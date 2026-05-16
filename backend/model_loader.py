import os
import torch
from realesrgan import RealESRGANer
from basicsr.archs.rrdbnet_arch import RRDBNet

def get_realesrgan_model(model_name='Lumina', device='cuda' if torch.device('cuda' if torch.cuda.is_available() else 'cpu').type == 'cuda' else 'cpu'):
    """
    Load the Real-ESRGAN model for inference.
    We use our custom trained 'Lumina' weights.
    """
    # Standard RRDBNet architecture for ESRGAN/Real-ESRGAN
    model = RRDBNet(num_in_ch=3, num_out_ch=3, num_feat=64, num_block=23, num_grow_ch=32, scale=4)
    
    # NEW PATH: Root models folder
    model_path = os.path.join(os.getcwd(), 'models', 'esrgan_lumina_x4.pth')
    
    if not os.path.exists(model_path):
        print(f"Warning: Custom weights not found at {model_path}. Falling back to default RealESRGAN_x4plus.")
        model_path = None # RealESRGANer will download defaults
    else:
        print(f"🔥 Loading Custom Lumina Weights from: {model_path}")

    upsampler = RealESRGANer(
        scale=4,
        model_path=model_path,
        model=model,
        tile=400,
        tile_pad=10,
        pre_pad=0,
        half=True if str(device) == 'cuda' else False,
        device=device
    )
    return upsampler
