import os
import requests
from tqdm import tqdm

MODELS = {
    "gfpgan/weights/detection_Resnet50_Final.pth": "https://github.com/xinntao/facexlib/releases/download/v0.1.0/detection_Resnet50_Final.pth",
    "gfpgan/weights/parsing_parsenet.pth": "https://github.com/xinntao/facexlib/releases/download/v0.2.2/parsing_parsenet.pth",
    "models/net_g_125000.pth": "https://huggingface.co/Mr-Vicky-06/Lumina-AI/resolve/main/net_g_125000.pth" # Placeholder URL
}

def download_file(url, path):
    if os.path.exists(path):
        print(f"✅ {path} already exists.")
        return

    print(f"📥 Downloading {path}...")
    os.makedirs(os.path.dirname(path), exist_ok=True)
    
    response = requests.get(url, stream=True)
    total_size = int(response.headers.get('content-length', 0))
    
    with open(path, 'wb') as file, tqdm(
        desc=path,
        total=total_size,
        unit='iB',
        unit_scale=True,
        unit_divisor=1024,
    ) as bar:
        for data in response.iter_content(chunk_size=1024):
            size = file.write(data)
            bar.update(size)

if __name__ == "__main__":
    print("🚀 Starting Lumina AI Model Downloader...")
    for path, url in MODELS.items():
        try:
            download_file(url, path)
        except Exception as e:
            print(f"❌ Failed to download {path}: {e}")
    print("\n✅ All models ready!")
