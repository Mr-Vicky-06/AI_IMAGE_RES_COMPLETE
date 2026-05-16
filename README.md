# <img src="docs/images/lumina-logo.svg" width="40" height="40" /> Lumina AI: Super-Resolution Redefined

<div align="center">
  <img src="lumina_premium_banner_1778909178267.png" alt="Lumina AI Banner" width="100%" />
  
  <p align="center">
    <a href="https://github.com/Mr-Vicky-06/AI_IMAGE_SUPER_RESOLUTION/stargazers"><img src="https://img.shields.io/github/stars/Mr-Vicky-06/AI_IMAGE_SUPER_RESOLUTION?style=for-the-badge&color=8B5CF6&logo=github" alt="Stars" /></a>
    <a href="https://github.com/Mr-Vicky-06/AI_IMAGE_SUPER_RESOLUTION/network/members"><img src="https://img.shields.io/github/forks/Mr-Vicky-06/AI_IMAGE_SUPER_RESOLUTION?style=for-the-badge&color=6366F1&logo=github" alt="Forks" /></a>
    <a href="https://github.com/Mr-Vicky-06/AI_IMAGE_SUPER_RESOLUTION/issues"><img src="https://img.shields.io/github/issues/Mr-Vicky-06/AI_IMAGE_SUPER_RESOLUTION?style=for-the-badge&color=EC4899&logo=github" alt="Issues" /></a>
    <img src="https://img.shields.io/badge/Status-Production--Ready-success?style=for-the-badge&color=10B981" alt="Status" />
  </p>
</div>

---

## ✨ Cinematic Quality. Powered by AI.

Lumina AI is an ultra-premium image super-resolution platform designed to breathe new life into low-resolution imagery. Whether it's restoring family photos, enhancing CCTV footage, or upscaling digital art to 4K, Lumina uses state-of-the-art Deep Learning models to deliver professional results in seconds.

### 🌟 Key Features

| Feature | Description |
| :--- | :--- |
| **🚀 4x Cinematic Upscaling** | Transform low-res images into crisp 4K masterpieces using Real-ESRGAN. |
| **💎 Enhanced Denoising** | Integrated Fast Non-Local Means algorithm to clean up grainy and noisy inputs. |
| **🖼️ Intelligent Tiling** | Process "heavy" images (up to 4K original) without crashing, thanks to memory-aware tiling. |
| **👤 Face Restoration** | Built-in GFPGAN integration for crystal-clear portrait enhancements. |
| **📥 Direct UI Download** | Seamless, single-click binary downloads directly from the dashboard. |
| **📜 History Vault** | Track and revisit your past enhancements with an integrated gallery. |

---

## 🛠️ The Tech Stack

Lumina is built on a high-performance, scalable architecture:

- **Frontend**: `React 19` + `Vite` + `Framer Motion` for a silky-smooth UI.
- **Backend**: `FastAPI` (Python) for high-concurrency requests.
- **AI Core**: `PyTorch` + `Real-ESRGAN` + `GFPGAN`.
- **Worker Queue**: `Celery` + `Redis` for background image processing.
- **Storage**: `Cloudinary` (Images) + `Supabase` (User Data & Auth).

---

## 🚀 Quick Start

### 1. Clone the Repository
```bash
git clone https://github.com/Mr-Vicky-06/AI_IMAGE_SUPER_RESOLUTION.git
cd AI_IMAGE_SUPER_RESOLUTION
```

### 2. Configure Environment
Create a `.env` file in the root:
```env
CLOUDINARY_CLOUD_NAME=your_name
CLOUDINARY_API_KEY=your_key
CLOUDINARY_API_SECRET=your_secret
SUPABASE_URL=your_url
SUPABASE_KEY=your_key
REDIS_URL=redis://localhost:6379/0
```

### 3. Download AI Models
Lumina uses high-fidelity weights. Run the downloader to fetch them:
```bash
python download_models.py
```

### 4. Spin Up Services
```bash
# Start Backend
uv run python -m backend.app

# Start Worker (New Terminal)
celery -A backend.worker worker --loglevel=info -P solo

# Start Frontend (New Terminal)
cd frontend
npm run dev
```

---

## 🎨 Architecture & Workflow

<div align="center">
  <img src="docs/images/lumina-architecture.svg" alt="Architecture" width="45%" />
  <img src="docs/images/lumina-workflow-strip.svg" alt="Workflow" width="45%" />
</div>

---

## ⚖️ License

Distributed under the MIT License. See `LICENSE` for more information.

<div align="center">
  <sub>Built with ❤️ by the Lumina AI Team</sub>
</div>
