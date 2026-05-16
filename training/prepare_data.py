import cv2
import os
import numpy as np
from glob import glob
from multiprocessing import Pool
from tqdm import tqdm

def extract_subimages(hr_img_path, dest_hr_dir, crop_size=400, step=200):
    """
    Crops large HR image into overlapping sub-images.
    """
    img_name = os.path.basename(hr_img_path).split('.')[0]
    img = cv2.imread(hr_img_path, cv2.IMREAD_UNCHANGED)
    
    if img is None:
        return
        
    h, w = img.shape[0:2]
    
    # Extract patches
    h_space = np.arange(0, h - crop_size + 1, step)
    w_space = np.arange(0, w - crop_size + 1, step)
    
    # If image is smaller than crop size, handle gracefully
    if len(h_space) == 0 or len(w_space) == 0:
        return
        
    index = 0
    for x in h_space:
        for y in w_space:
            index += 1
            crop_img = img[x:x + crop_size, y:y + crop_size, ...]
            save_path = os.path.join(dest_hr_dir, f"{img_name}_s{index:03d}.png")
            cv2.imwrite(save_path, crop_img)

def generate_lr_pair(args):
    """
    Generate LR image by downsampling HR sub-image.
    """
    hr_path, lr_dir, scale = args
    img = cv2.imread(hr_path)
    if img is None:
        return
        
    h, w, _ = img.shape
    new_h, new_w = h // scale, w // scale
    
    lr_img = cv2.resize(img, (new_w, new_h), interpolation=cv2.INTER_CUBIC)
    
    base_name = os.path.basename(hr_path)
    cv2.imwrite(os.path.join(lr_dir, base_name), lr_img)

def main():
    HR_DIR = "data/train_HR"
    HR_SUB_DIR = "data/train_HR_sub"
    LR_SUB_DIR = "data/train_LR_sub"
    SCALE = 4
    
    for d in [HR_SUB_DIR, LR_SUB_DIR]:
        os.makedirs(d, exist_ok=True)
        
    hr_images = glob(os.path.join(HR_DIR, '*.png')) + glob(os.path.join(HR_DIR, '*.jpg'))
    print(f"Found {len(hr_images)} HR images. Extracting sub-images...")
    
    # Extract sub-images using pool
    for img_path in tqdm(hr_images, desc="Cropping HR"):
        extract_subimages(img_path, HR_SUB_DIR)
        
    # Generate LR pairs
    sub_hr_images = glob(os.path.join(HR_SUB_DIR, '*.png'))
    print(f"\nGenerated {len(sub_hr_images)} sub-images. Creating LR pairs...")
    
    args = [(path, LR_SUB_DIR, SCALE) for path in sub_hr_images]
    with Pool(os.cpu_count()) as p:
        list(tqdm(p.imap(generate_lr_pair, args), total=len(args), desc="Downsampling"))
        
    print("✅ Sub-image and LR generation complete!")

if __name__ == "__main__":
    main()
