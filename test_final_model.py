import cv2
import os
import torch
from backend.model_loader import get_realesrgan_model

def test_inference():
    print("🚀 Starting Final Lumina Quality Test...")
    
    # 1. Initialize the model
    device = torch.device('cuda' if torch.cuda.is_available() else 'cpu')
    print(f"💻 Using Device: {device}")
    
    # This uses your production weights
    upsampler = get_realesrgan_model(device=device)
    
    # 2. Corrected Test Image Path
    test_img_path = os.path.join(os.getcwd(), 'data', 'val_LR', '000001.png')
    
    if not os.path.exists(test_img_path):
        print(f"❌ Test image not found at {test_img_path}.")
        return

    print(f"📸 Loading Test Image: {test_img_path}")
    img = cv2.imread(test_img_path, cv2.IMREAD_COLOR)
    
    # 3. Enhance
    print("✨ Upscaling to Cinematic 4K... (This will take a few seconds)")
    output, _ = upsampler.enhance(img, outscale=4)
    
    # 4. Save
    output_dir = 'test_results'
    os.makedirs(output_dir, exist_ok=True)
    output_path = os.path.join(output_dir, 'lumina_final_test.png')
    
    cv2.imwrite(output_path, output)
    print(f"✅ Success! Enhanced image saved to: {output_path}")
    print("📂 Check 'test_results/lumina_final_test.png' now!")

if __name__ == "__main__":
    test_inference()
