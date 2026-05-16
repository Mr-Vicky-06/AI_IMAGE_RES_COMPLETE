import cv2
import numpy as np
import torch
from realesrgan import RealESRGANer
try:
    from gfpgan import GFPGANer
    HAS_GFPGAN = True
except ImportError:
    HAS_GFPGAN = False

class ImageEnhancer:
    def __init__(self, model_name='RealESRGAN_x4plus', device=None):
        if device is None:
            self.device = torch.device('cuda' if torch.cuda.is_available() else 'cpu')
        else:
            self.device = device
            
        print(f"Using device: {self.device}")
        
        # Initialize Real-ESRGAN
        from .model_loader import get_realesrgan_model
        self.upsampler = get_realesrgan_model(model_name, self.device)
        
        # Initialize GFPGAN for face enhancement
        self.face_enhancer = None
        if HAS_GFPGAN:
            try:
                # We'll use the official GFPGANv1.3 for best stability
                self.face_enhancer = GFPGANer(
                    model_path='https://github.com/TencentARC/GFPGAN/releases/download/v1.3.0/GFPGANv1.3.pth',
                    upscale=4,
                    arch='clean',
                    channel_multiplier=2,
                    bg_upsampler=self.upsampler
                )
                print("GFPGAN Face Restorer initialized.")
            except Exception as e:
                print(f"Failed to load GFPGAN: {e}. Falling back to standard mode.")

    def enhance(self, image_bytes, mode='standard'):
        """
        Enhance an image from bytes and return enhanced image bytes.
        """
        # Convert bytes to numpy array for OpenCV
        nparr = np.frombuffer(image_bytes, np.uint8)
        img = cv2.imdecode(nparr, cv2.IMREAD_COLOR)
        
        if img is None:
            raise ValueError("Could not decode image bytes")

        # PRE-PROCESSING: Denoising
        # If image has lots of noise, we apply a denoising filter before upscaling
        if mode in ['standard', 'cctv', 'low light']:
            # fastNlMeansDenoisingColored parameters:
            # h: filter strength (higher = more denoise but less detail)
            # templateWindowSize: 7 is standard
            # searchWindowSize: 21 is standard
            h_val = 3 if mode == 'standard' else 10 # Stronger for CCTV
            img = cv2.fastNlMeansDenoisingColored(img, None, h_val, h_val, 7, 21)

        if mode == 'face' and self.face_enhancer is not None:
            # GFPGAN handles both upscaling and face restoration
            _, _, output = self.face_enhancer.enhance(img, has_aligned=False, only_center_face=False, paste_back=True)
        else:
            # Standard Real-ESRGAN enhancement
            output, _ = self.upsampler.enhance(img, outscale=4)
        
        # Encode result back to bytes (PNG format for lossless quality)
        _, buffer = cv2.imencode('.png', output)
        return buffer.tobytes()
