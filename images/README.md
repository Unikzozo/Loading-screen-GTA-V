# 📁 Images Folder

All images for the loading screen are stored in this single folder.

## 📋 Image Types

### 1. Background Images
- **Format**: `.png` or `.jpg`
- **Naming**: `city-1.png`, `city-2.png`, etc.
- **Usage**: Background images that change automatically
- **Recommended size**: 1920x1080 or higher

### 2. Overlay Images (Transparent)
- **Format**: `.png` with transparent background
- **Naming**: `votre-image-1.png`, `votre-image-2.png`, etc.
- **Usage**: Transparent images that move horizontally at the bottom
- **Recommended size**: 200x200px to 600x600px

### 3. Server Logo
- **Format**: `.png` (with transparent background recommended)
- **Naming**: `server-logo.png`
- **Usage**: Server logo displayed at the top
- **Recommended size**: 200x100px or similar ratio

## 📝 Configuration

In `script.js`, configure your images:

```javascript
// Background images
const backgroundImages = [
    'images/city-1.png',
    'images/city-2.png',
    'images/city-3.png',
    'images/city-4.png'
];

// Overlay images (must match background order)
const overlayImages = [
    'images/votre-image-1.png', // For background 1
    'images/votre-image-2.png', // For background 2
    'images/votre-image-3.png', // For background 3
    'images/votre-image-4.png'  // For background 4
];

// Server logo
const serverConfig = {
    logo: "images/server-logo.png"
};
```

## 🎯 File Structure

```
images/
├── city-1.png          # Background 1
├── city-2.png          # Background 2
├── city-3.png          # Background 3
├── city-4.png          # Background 4
├── votre-image-1.png   # Overlay 1 (for background 1)
├── votre-image-2.png   # Overlay 2 (for background 2)
├── votre-image-3.png   # Overlay 3 (for background 3)
├── votre-image-4.png   # Overlay 4 (for background 4)
└── server-logo.png     # Server logo
```

## 💡 Tips

- Keep file sizes under 2MB for better performance
- Use PNG for images with transparency
- Use JPG for photos/backgrounds
- Ensure overlay images have transparent backgrounds
- Logo should have transparent background for best results
