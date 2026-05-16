import subprocess
import time
import os

def start_backend():
    print("Starting Backend...")
    # Using python -m backend.app
    return subprocess.Popen(["uv", "run", "python", "-m", "backend.app"], 
                            cwd=os.getcwd(),
                            stdout=subprocess.PIPE,
                            stderr=subprocess.PIPE)

def start_frontend():
    print("Starting Frontend...")
    return subprocess.Popen(["npm", "run", "dev"], 
                            cwd=os.path.join(os.getcwd(), "frontend"),
                            stdout=subprocess.PIPE,
                            stderr=subprocess.PIPE)

if __name__ == "__main__":
    be = start_backend()
    fe = start_frontend()
    
    print("Services starting...")
    time.sleep(10) # Wait for startup
    
    print("Backend PID:", be.pid)
    print("Frontend PID:", fe.pid)
    
    # We keep them running while the agent takes screenshots
    # The agent will likely terminate this script when done
    try:
        while True:
            time.sleep(1)
    except KeyboardInterrupt:
        be.terminate()
        fe.terminate()
