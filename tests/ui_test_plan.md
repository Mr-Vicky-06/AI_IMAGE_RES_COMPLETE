# Manual UI/UX Black Box Test Plan

Follow these steps to verify the application from a user perspective.

## 1. Authentication Flow
- [ ] **Signup**: Attempt to create a new account. Verify email validation.
- [ ] **Login**: Log in with newly created credentials.
- [ ] **Logout**: Log out and ensure protected routes (like Profile/History) are inaccessible.

## 2. Image Enhancement Flow
- [ ] **Upload**: Drag and drop a PNG image. Verify the preview appears.
- [ ] **Mode Selection**: Switch between Standard, Face, and CCTV modes.
- [ ] **Processing**: Click "Enhance Now". Verify the status loader appears with "AI is working...".
- [ ] **Comparison**: Once finished, use the slider to compare original and enhanced images.

## 3. Specialized Features
- [ ] **Large Image**: Upload an image > 2MB. Verify tiling works and the app doesn't crash.
- [ ] **Noisy Image**: Upload a grainy image in CCTV mode. Verify the denoising effect.

## 4. Download and Persistence
- [ ] **Direct Download**: Click "Download 4K". Verify the file is saved directly to your computer (no new window).
- [ ] **History**: Navigate to the History tab. Verify the previously enhanced image appears.
- [ ] **History Download**: Click the download icon in the gallery. Verify it works correctly.

## 5. Usage Limits
- [ ] **Quota Check**: Perform 5 enhancements. Verify the 6th enhancement shows a "Free tier limit exceeded" message.
