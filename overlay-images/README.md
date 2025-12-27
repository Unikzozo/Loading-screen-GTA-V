# 🎨 Images Overlay (Images Transparentes Animées)

Placez vos images avec fond transparent dans ce dossier. Ces images bougeront horizontalement pendant l'affichage de chaque image de fond.

## 📋 Instructions

1. **Ajoutez vos images** dans ce dossier (`overlay-images/`)
   - Format : `.png` avec fond transparent (recommandé)
   - Taille recommandée : 200x200px à 600x600px
   - Les images bougeront de droite à gauche ou de gauche à droite

2. **Modifiez le fichier `script.js`** :
   - Ouvrez `script.js`
   - Trouvez le tableau `overlayImages` (ligne ~35)
   - Ajoutez vos images :
   
```javascript
const overlayImages = [
    'overlay-images/overlay-1.png',
    'overlay-images/overlay-2.png',
    'overlay-images/overlay-3.png',
    'overlay-images/overlay-4.png'
];
```

## ⚙️ Configuration

Dans `script.js`, vous pouvez configurer les images overlay :

```javascript
const overlayConfig = {
    enabled: true, // Activez/désactivez les images overlay
    animationDuration: 6000, // Durée de l'animation (doit correspondre au changement d'image)
    direction: 'random', // 'left-to-right', 'right-to-left', ou 'random'
    verticalPosition: 'center', // 'top', 'center', 'bottom', ou un nombre en px
    size: 'medium' // 'small', 'medium', 'large', ou {width: '300px', height: '300px'}
};
```

## 🎨 Options de Direction

- `'left-to-right'` : L'image bouge de gauche à droite
- `'right-to-left'` : L'image bouge de droite à gauche
- `'random'` : Direction aléatoire pour chaque image

## 📐 Options de Position Verticale

- `'top'` : En haut de l'écran
- `'center'` : Au centre (par défaut)
- `'bottom'` : En bas de l'écran
- `150` : Position personnalisée en pixels depuis le haut

## 📏 Options de Taille

- `'small'` : 200x200px maximum
- `'medium'` : 400x400px maximum (par défaut)
- `'large'` : 600x600px maximum
- `{width: '300px', height: '300px'}` : Taille personnalisée

## 💡 Exemple

```
overlay-images/
├── overlay-1.png
├── overlay-2.png
├── overlay-3.png
└── overlay-4.png
```

Les images apparaîtront une par une, synchronisées avec le changement des images de fond, et bougeront horizontalement à travers l'écran.

## 🎯 Synchronisation

Les images overlay sont synchronisées avec les images de fond :
- Une nouvelle image overlay apparaît à chaque changement d'image de fond
- L'animation dure 6 secondes (même durée que l'affichage de chaque image de fond)
- Une image overlay aléatoire est sélectionnée à chaque fois

