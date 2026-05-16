import os
from datetime import datetime, timezone
from fastapi import FastAPI, File, UploadFile, HTTPException, Depends, Request
from fastapi.middleware.cors import CORSMiddleware
from fastapi.security import OAuth2PasswordBearer
from slowapi import Limiter, _rate_limit_exceeded_handler
from slowapi.util import get_remote_address
from slowapi.errors import RateLimitExceeded
from celery.result import AsyncResult

from .database import get_supabase
from .worker import enhance_image_task, celery_app

limiter = Limiter(key_func=get_remote_address)
app = FastAPI(title="Lumina AI Super-Resolution SaaS")

app.state.limiter = limiter
app.add_exception_handler(RateLimitExceeded, _rate_limit_exceeded_handler)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

oauth2_scheme = OAuth2PasswordBearer(tokenUrl="login")

def get_current_user_id(token: str = Depends(oauth2_scheme)):
    try:
        supabase = get_supabase()
        user_response = supabase.auth.get_user(token)
        if not user_response or not user_response.user:
            raise HTTPException(status_code=401, detail="Invalid token")
        return user_response.user.id
    except Exception as e:
        raise HTTPException(status_code=401, detail=f"Could not validate credentials: {str(e)}")

def check_and_update_usage(user_id: str):
    try:
        supabase = get_supabase()
        
        # Get current usage
        response = supabase.table("usage_limits").select("*").eq("user_id", user_id).execute()
        
        today = datetime.now(timezone.utc).date().isoformat()
        
        if not response.data:
            # First time user
            supabase.table("usage_limits").insert({
                "user_id": user_id,
                "daily_count": 1,
                "last_reset": today
            }).execute()
            return True
            
        usage = response.data[0]
        
        # Check if we need to reset
        if usage["last_reset"] != today:
            supabase.table("usage_limits").update({
                "daily_count": 1,
                "last_reset": today
            }).eq("user_id", user_id).execute()
            return True
            
        # Check limit (Free tier = 5)
        if usage["daily_count"] >= 5:
            return False
            
        # Increment usage
        supabase.table("usage_limits").update({
            "daily_count": usage["daily_count"] + 1
        }).eq("user_id", user_id).execute()
        
        return True
    except Exception as e:
        print(f"⚠️ Usage Limit Failover: Supabase unreachable ({e}). Allowing request.")
        # Failover: allow the request if the DB is down to ensure service availability
        return True

@app.post("/enhance")
@limiter.limit("10/minute")
async def enhance_image(
    request: Request,
    file: UploadFile = File(...), 
    mode: str = "standard",
    user_id: str = Depends(get_current_user_id)
):
    """
    Protected endpoint: Triggers Celery task if usage limit allows.
    """
    if not file.content_type.startswith("image/"):
        raise HTTPException(status_code=400, detail="File must be an image")
        
    # 1. Enforce Daily Quota
    allowed = check_and_update_usage(user_id)
    if not allowed:
        raise HTTPException(status_code=429, detail="Free tier limit exceeded. You have used your 5 free enhancements today.")
        
    try:
        contents = await file.read()
        
        # 2. Trigger Celery Worker
        task = enhance_image_task.delay(contents, mode, user_id)
        
        return {"task_id": task.id, "status": "processing"}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/status/{task_id}")
async def get_task_status(task_id: str, user_id: str = Depends(get_current_user_id)):
    task_result = AsyncResult(task_id, app=celery_app)
    
    if not task_result.ready():
        return {"task_id": task_id, "status": "processing"}
        
    result = task_result.result
    
    if result.get("status") == "error":
        raise HTTPException(status_code=500, detail=result.get("message"))
        
    # If successful, save to Supabase History
    if result.get("status") == "success" and not result.get("saved_to_db"):
        supabase = get_supabase()
        supabase.table("image_history").insert({
            "user_id": user_id,
            "cloudinary_url": result["url"],
            "mode": result["mode"]
        }).execute()
        
        # Prevent duplicate inserts if checked again
        result["saved_to_db"] = True 
        
    return result

@app.get("/history")
async def get_history(user_id: str = Depends(get_current_user_id)):
    supabase = get_supabase()
    response = supabase.table("image_history").select("*").eq("user_id", user_id).execute()
    return response.data

@app.get("/usage")
async def get_usage(user_id: str = Depends(get_current_user_id)):
    try:
        supabase = get_supabase()
        response = supabase.table("usage_limits").select("*").eq("user_id", user_id).execute()
        
        today = datetime.now(timezone.utc).date().isoformat()
        
        if not response.data or response.data[0]["last_reset"] != today:
            # Implicitly 0 used today if not in DB or hasn't been reset today
            used = 0
        else:
            used = response.data[0]["daily_count"]
            
        return {"used": used, "limit": 5, "remaining": max(0, 5 - used)}
    except Exception as e:
        print(f"⚠️ Usage Get Failover: {e}")
        # Default to 0 used if DB is down
        return {"used": 0, "limit": 5, "remaining": 5}

@app.get("/health")
async def health_check():
    return {"status": "ok", "architecture": "scalable"}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
