# Lumina AI GitHub Push Script

Write-Host "Starting Premium GitHub Push..." -ForegroundColor Cyan

# 1. Initialize Git
if (!(Test-Path .git)) {
    git init
}

# 2. Add remote
git remote remove origin
git remote add origin https://github.com/Mr-Vicky-06/AI_IMAGE_RES_COMPLETE.git

# 3. Add files
git add .

# 4. Commit
git commit -m "Premium Lumina AI Release: Tiling, Denoising, and UI Improvements"

# 5. Force Push (to clear the repo history)
Write-Host "Pushing to GitHub (Force Push to wipe history)..." -ForegroundColor Yellow
git push -u origin main --force

Write-Host "Success! Your repository is now premium and live." -ForegroundColor Green
Write-Host "View it here: https://github.com/Mr-Vicky-06/AI_IMAGE_SUPER_RESOLUTION" -ForegroundColor Green
