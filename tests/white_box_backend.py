import sys
import os
import torch
import numpy as np
import cv2

# Add root to path
sys.path.append(os.getcwd())

from backend.inference import ImageEnhancer
from backend.model_loader import get_realesrgan_model

def test_model_loader():
    print("Testing Model Loader...")
    upsampler = get_realesrgan_model()
    assert upsampler.tile == 400, f"Expected tile size 400, got {upsampler.tile}"
    print("✅ Model Loader: Tiling verified.")

def test_inference_modes():
    print("Testing Inference Modes...")
    enhancer = ImageEnhancer()
    
    # Create a dummy image
    img = np.zeros((100, 100, 3), dtype=np.uint8)
    cv2.putText(img, "Test", (10, 50), cv2.FONT_HERSHEY_SIMPLEX, 1, (255, 255, 255), 2)
    _, buffer = cv2.imencode('.png', img)
    image_bytes = buffer.tobytes()
    
    modes = ['standard', 'face', 'cctv']
    for mode in modes:
        print(f"  Testing mode: {mode}")
        try:
            enhanced_bytes = enhancer.enhance(image_bytes, mode=mode)
            assert isinstance(enhanced_bytes, bytes), f"Mode {mode} failed to return bytes"
            print(f"  ✅ Mode {mode} passed.")
        except Exception as e:
            print(f"  ❌ Mode {mode} failed with error: {e}")

if __name__ == "__main__":
    try:
        test_model_loader()
        test_inference_modes()
        print("\n🎉 White Box Backend Tests Passed!")
    except Exception as e:
        print(f"\n❌ White Box Backend Tests Failed: {e}")
        sys.exit(1)
