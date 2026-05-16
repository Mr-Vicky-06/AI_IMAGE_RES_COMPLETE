import os
import requests
import zipfile
from tqdm import tqdm

def download_file(url, dest_folder):
    if not os.path.exists(dest_folder):
        os.makedirs(dest_folder)
    
    filename = url.split('/')[-1]
    file_path = os.path.join(dest_folder, filename)
    
    existing_size = 0
    if os.path.exists(file_path):
        existing_size = os.path.getsize(file_path)
    
    headers = {}
    if existing_size > 0:
        headers['Range'] = f'bytes={existing_size}-'
        
    print(f"Downloading {filename}...")
    response = requests.get(url, stream=True, headers=headers)
    
    # Check if the server supports range requests (206 Partial Content)
    if response.status_code == 416:
        print(f"File {filename} is already fully downloaded.")
        return file_path
    
    mode = 'ab' if response.status_code == 206 else 'wb'
    
    if mode == 'wb':
        existing_size = 0 # Server didn't support range, overwrite
        
    total_size = int(response.headers.get('content-length', 0)) + existing_size
    
    with open(file_path, mode) as file, tqdm(
        desc=filename,
        total=total_size,
        initial=existing_size,
        unit='iB',
        unit_scale=True,
        unit_divisor=1024,
    ) as bar:
        for data in response.iter_content(chunk_size=1024 * 1024): # 1MB chunks
            size = file.write(data)
            bar.update(size)
    return file_path

def unzip_file(file_path, dest_folder):
    print(f"Extracting {file_path}...")
    with zipfile.ZipFile(file_path, 'r') as zip_ref:
        zip_ref.extractall(dest_folder)

import tarfile
import shutil

def extract_tar(file_path, dest_folder):
    print(f"Extracting {file_path}...")
    with tarfile.open(file_path, 'r') as tar_ref:
        tar_ref.extractall(dest_folder)

def main():
    # DIV2K & Flickr2K URLs
    DIV2K_URL = "http://data.vision.ee.ethz.ch/cvl/DIV2K/DIV2K_train_HR.zip"
    FLICKR2K_URL = "https://cv.snu.ac.kr/research/EDSR/Flickr2K.tar"
    DATA_DIR = "data"
    TRAIN_HR_DIR = os.path.join(DATA_DIR, "train_HR")
    
    if not os.path.exists(TRAIN_HR_DIR):
        os.makedirs(TRAIN_HR_DIR)
    
    # 1. Download datasets
    print("--- Downloading DIV2K ---")
    div2k_zip = download_file(DIV2K_URL, DATA_DIR)
    
    print("--- Downloading Flickr2K ---")
    flickr2k_tar = None
    try:
        flickr2k_tar = download_file(FLICKR2K_URL, DATA_DIR)
    except requests.exceptions.ConnectionError as e:
        print(f"Warning: Could not connect to Flickr2K server. Server might be down. Error: {e}")
        print("Proceeding with DIV2K only.")
    except Exception as e:
        print(f"Warning: Failed to download Flickr2K: {e}")
    
    # 2. Extract datasets
    print("--- Extracting Datasets ---")
    unzip_file(div2k_zip, DATA_DIR)
    if flickr2k_tar:
        try:
            extract_tar(flickr2k_tar, DATA_DIR)
        except Exception as e:
            print(f"Error extracting Flickr2K (might be incomplete): {e}")

    # 3. Merge into train_HR
    print("--- Merging into train_HR ---")
    div2k_extracted = os.path.join(DATA_DIR, 'DIV2K_train_HR')
    flickr2k_extracted = os.path.join(DATA_DIR, 'Flickr2K', 'Flickr2K_HR')
    
    if os.path.exists(div2k_extracted):
        for file in os.listdir(div2k_extracted):
            shutil.move(os.path.join(div2k_extracted, file), os.path.join(TRAIN_HR_DIR, file))
        os.rmdir(div2k_extracted)
        
    if os.path.exists(flickr2k_extracted):
        for file in os.listdir(flickr2k_extracted):
            shutil.move(os.path.join(flickr2k_extracted, file), os.path.join(TRAIN_HR_DIR, file))
            
    print("✅ Data Collection Complete!")
    print(f"Unified HR images are in: {TRAIN_HR_DIR}")
    print("Now run 'python training/prepare_data.py' to generate sub-images and LR pairs.")

if __name__ == "__main__":
    main()
