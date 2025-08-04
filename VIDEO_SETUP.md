# 🎬 Video Setup Guide

## Cara Upload Video untuk Website Birthday

### Option 1: Google Drive (Mudah)
1. Upload video ke Google Drive
2. Klik kanan file → Share → Anyone with the link
3. Copy link dan ambil FILE_ID nya
4. Ganti `YOUR_GOOGLE_DRIVE_FILE_ID` di App.jsx dengan FILE_ID tersebut

**Contoh:**
- Google Drive Link: `https://drive.google.com/file/d/1ABC123xyz/view?usp=sharing`
- FILE_ID: `1ABC123xyz`
- Ganti di code: `https://drive.google.com/uc?export=download&id=1ABC123xyz`

### Option 2: Kompres Video (Recommended!)
Untuk file 178MB, bisa dikecilkan ke ~20-30MB:

**Online Compressor:**
- CloudConvert.com
- Clipchamp.com
- FreeConvert.com

**Settings yang disarankan:**
- Resolution: 1280x720 (HD)
- Bitrate: 1000-2000 kbps
- Format: MP4 (H.264)

### Option 3: YouTube/Vimeo Embed
Upload ke YouTube (private/unlisted) lalu embed iframe

### Option 4: Cloud Storage
- Dropbox
- OneDrive  
- Firebase Storage

## Untuk File Lokal
Jika mau tetap lokal, taruh di: `public/birthday-video.mp4`
