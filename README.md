# GTA V Style Loading Screen

A professional loading screen inspired by Grand Theft Auto V, featuring dynamic backgrounds, animated overlays, and smooth transitions.

## Features

- **Dynamic Background Images**: Automatically rotating background images with smooth fade transitions
- **Animated Overlay Images**: Transparent overlay images with movement animations synchronized with backgrounds
- **Progress Bar**: Realistic loading progress with percentage display
- **Dynamic Tips**: Rotating tips and hints during loading
- **Background Music**: Optional background audio with fade in/out
- **Multi-language Support**: French and English language switching
- **Server Customization**: Customizable server name and logo
- **Responsive Design**: Works on all screen sizes
- **Smooth Animations**: Professional transitions and effects

## Installation

1. Download or clone this repository
2. Place your images in the `images/` folder
3. Place your audio file in the `audio/` folder (optional)
4. Open `index.html` in a web browser

**Note**: For audio to work properly, use a local HTTP server instead of opening the file directly:
```bash
python -m http.server 8000
```
Then open: `http://localhost:8000`

## File Structure

```
loading-screen/
├── index.html          # Main HTML structure
├── style.css           # Styles and animations
├── script.js           # Core functionality
├── translations.js     # Language translations
├── images/            # Background and overlay images
│   ├── city-1.png
│   ├── city-2.png
│   ├── city-3.png
│   ├── city-4.png
│   ├── votre-image-1.png
│   ├── votre-image-2.png
│   ├── votre-image-3.png
│   ├── votre-image-4.png
│   └── server-logo.png
└── audio/              # Audio files
    └── loading-music.mp3
```

## Configuration

### Server Configuration

Edit `script.js` to customize your server:

```javascript
const serverConfig = {
    name: "Your Server Name",
    logo: "images/server-logo.png"
};
```

### Background Images

Add your background images to the `images/` folder and update the array in `script.js`:

```javascript
const backgroundImages = [
    'images/city-1.png',
    'images/city-2.png',
    'images/city-3.png',
    'images/city-4.png'
];
```

### Overlay Images

Add your transparent overlay images to the `images/` folder and update the array:

```javascript
const overlayImages = [
    'images/votre-image-1.png', // For background 1
    'images/votre-image-2.png', // For background 2
    'images/votre-image-3.png', // For background 3
    'images/votre-image-4.png'  // For background 4
];
```

### Audio Configuration

Configure audio settings in `script.js`:

```javascript
const audioConfig = {
    enabled: true,
    volume: 0.3,
    fadeInDuration: 2000,
    file: 'audio/loading-music.mp3'
};
```

### Language Configuration

Change the default language in `script.js`:

```javascript
let currentLanguage = 'en'; // 'en' for English, 'fr' for French
```

## Animation Details

### Background Images
- Each background displays for 5 seconds
- Smooth 1-second fade transition between backgrounds
- Infinite loop through all backgrounds

### Overlay Images
- **Overlay 1**: Moves 400px to the right over 12 seconds (slow)
- **Overlay 2**: Moves 400px to the left over 6 seconds
- **Overlay 3**: Starts 200px left, moves 600px to the right over 12 seconds (slow)
- **Overlay 4**: Starts 200px left, moves 600px to the right over 6 seconds
- **Overlay 5**: Starts 200px left, moves 600px to the right over 12 seconds (slow)
- All overlays fade in/out synchronized with their corresponding backgrounds

## Browser Compatibility

- Chrome/Edge (latest versions)
- Firefox (latest versions)
- Safari (latest versions)
- Opera (latest versions)
- Mobile browsers

## Customization

### Changing Colors

Edit colors in `style.css`:

```css
/* Main color (GTA V orange) */
color: #ff8c00;

/* Secondary color */
color: #ffa500;
```

### Adding Tips

Edit the `translations.js` file to add or modify tips in both languages.

### Adjusting Animation Speed

Modify transition durations in `script.js`:
- Background display duration: `setInterval(changeBackgroundImage, 5000)`
- Background fade duration: `transition: opacity 1s ease-in-out`
- Overlay movement duration: `transition: transform 6s linear` or `12s linear`

## Technical Details

- Pure JavaScript (no dependencies)
- CSS3 animations and transitions
- HTML5 audio API
- Responsive CSS Grid and Flexbox
- Cross-browser compatible

## License

This project is open source and available for free use and modification.

## Credits

Created by NOVA PLAY

Discord: [https://discord.gg/HuVKGNXzB5](https://discord.gg/HuVKGNXzB5)

---

**NOVA PLAY** - [Join our Discord](https://discord.gg/HuVKGNXzB5)
"# Loading-screen-GTA-V" 
