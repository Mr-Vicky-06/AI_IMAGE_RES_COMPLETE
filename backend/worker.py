import os
import cloudinary
import cloudinary.uploader
from celery import Celery
from dotenv import load_dotenv

load_dotenv()

# Initialize Celery
redis_url = os.getenv("REDIS_URL", "redis://localhost:6379/0")
celery_app = Celery("lumina_worker", broker=redis_url, backend=redis_url)

# Initialize Cloudinary
cloudinary.config(
    cloud_name=os.getenv("CLOUDINARY_CLOUD_NAME"),
    api_key=os.getenv("CLOUDINARY_API_KEY"),
    api_secret=os.getenv("CLOUDINARY_API_SECRET"),
    secure=True
)

# Global enhancer instance (loaded only once per worker process)
enhancer = None

def get_enhancer():
    global enhancer
    if enhancer is None:
        from .inference import ImageEnhancer
        enhancer = ImageEnhancer()
    return enhancer

@celery_app.task(name="enhance_image_task")
def enhance_image_task(image_bytes: bytes, mode: str, user_id: str):
    """
    Enhances the image and uploads to Cloudinary.
    """
    try:
        model = get_enhancer()
        enhanced_bytes = model.enhance(image_bytes, mode=mode)
        
        # Upload to Cloudinary
        upload_result = cloudinary.uploader.upload(
            enhanced_bytes, 
            folder="lumina_enhanced",
            resource_type="image"
        )
        
        secure_url = upload_result.get("secure_url")
        
        # Save metadata to Supabase here or return it to the FastAPI polling endpoint
        # For simplicity, we return the URL and let FastAPI handle the Supabase insert on status check
        return {"status": "success", "url": secure_url, "user_id": user_id, "mode": mode}
    except Exception as e:
        return {"status": "error", "message": str(e)}
