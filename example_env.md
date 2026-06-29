# PersistIQ — Environment Variables Template

Copy these into a `.env` file at the project root.
Never commit `.env` to git — it is already in `.gitignore`.

---

## Firebase Configuration

VITE_FIREBASE_API_KEY=your_firebase_api_key_here
VITE_FIREBASE_AUTH_DOMAIN=your_project_id.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id_here
VITE_FIREBASE_MESSAGING_SENDER_ID=your_messaging_sender_id_here
VITE_FIREBASE_APP_ID=your_firebase_app_id_here

# VITE_FIREBASE_STORAGE_BUCKET — not needed, using Cloudinary for file storage

## Gemini AI

VITE_GEMINI_API_KEY=your_gemini_api_key_here

## Web Search

# DuckDuckGo — FREE, no key needed, works out of the box.
# No environment variable required.

## Share Link — Cloudinary (Free, No Credit Card)
# 1. Sign up free at https://cloudinary.com
# 2. Dashboard → copy your Cloud Name
VITE_CLOUDINARY_CLOUD_NAME=your_cloud_name_here
# 3. Settings → Upload → Upload Presets → Add preset
#    Set Signing Mode = Unsigned, Folder = persistiq → Save → copy preset name
VITE_CLOUDINARY_UPLOAD_PRESET=your_upload_preset_name_here
