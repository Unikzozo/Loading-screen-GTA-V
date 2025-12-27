# 🔍 Debug Guide

## Logo Not Visible

### Check:
1. **File exists**: Make sure `logo/server-logo.png` exists
2. **Configuration**: In `script.js`, check `serverConfig.logo` is set:
   ```javascript
   const serverConfig = {
       logo: "logo/server-logo.png", // Make sure this path is correct
   };
   ```
3. **Console**: Open browser console (F12) and check for errors
4. **File format**: Logo should be PNG, JPG, or SVG

### Test:
- Open browser console (F12)
- Look for: "Server logo not found" or "Overlay image loaded successfully"
- Check Network tab to see if files are loading

## Overlay Images Not Visible

### Check:
1. **Files exist**: Make sure images are in `overlay-images/` folder
2. **Configuration**: In `script.js`, uncomment and add your images:
   ```javascript
   const overlayImages = [
       'overlay-images/overlay-1.png', // Uncomment these
       'overlay-images/overlay-2.png',
       'overlay-images/overlay-3.png',
       'overlay-images/overlay-4.png'
   ];
   ```
3. **Order matters**: overlay-1.png corresponds to background 1 (city-1.png)
4. **Console**: Check for messages like "No overlay images configured"

### Test:
- Open browser console (F12)
- You should see: "Loading overlay image: overlay-images/overlay-1.png for background 1"
- Check Network tab to see if overlay images are loading

## Quick Fix

1. **Add test overlay images**: Create 4 PNG files in `overlay-images/`:
   - overlay-1.png
   - overlay-2.png
   - overlay-3.png
   - overlay-4.png

2. **Uncomment in script.js**:
   ```javascript
   const overlayImages = [
       'overlay-images/overlay-1.png',
       'overlay-images/overlay-2.png',
       'overlay-images/overlay-3.png',
       'overlay-images/overlay-4.png'
   ];
   ```

3. **Refresh page** and check console for messages

