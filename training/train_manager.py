import subprocess
import os

def start_training(config_path="training/configs/train_esrgan.yml"):
    """
    Launches the BasicSR training process.
    """
    if not os.path.exists(config_path):
        print(f"Error: Config file not found at {config_path}")
        return

    print("🚀 Starting GAN Training Pipeline...")
    print("Architecture: RRDBNet (Advanced DCGAN)")
    
    # Command to run BasicSR training
    # We use 'python -m basicsr.train' to ensure it uses the installed package
    cmd = [
        "python", "-m", "basicsr.train",
        "-opt", config_path
    ]
    
    try:
        subprocess.run(cmd, check=True)
    except subprocess.CalledProcessError as e:
        print(f"Training failed with error: {e}")
    except KeyboardInterrupt:
        print("\nTraining paused by user.")

if __name__ == "__main__":
    # Check if GPU is available
    import torch
    if not torch.cuda.is_available():
        print("⚠️ WARNING: No GPU detected. Training GANs on CPU will be extremely slow.")
    
    start_training()
