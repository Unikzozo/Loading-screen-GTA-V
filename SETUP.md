# 🚀 Guide de Configuration Rapide

Ce guide vous aidera à configurer rapidement votre écran de chargement GTA V avec des images et de la musique.

## 📋 Checklist de configuration

### 1️⃣ Images de fond (Optionnel mais recommandé)

- [ ] Téléchargez 3-10 images de villes urbaines depuis :
  - Unsplash : https://unsplash.com/s/photos/urban-city-night
  - Pexels : https://www.pexels.com/search/city%20night/
  - Pixabay : https://pixabay.com/images/search/city%20night/
- [ ] Placez les images dans le dossier `images/`
- [ ] Renommez-les simplement (ex: `city-1.jpg`, `city-2.jpg`)
- [ ] Ouvrez `script.js` et décommentez/modifiez le tableau `backgroundImages` :

```javascript
const backgroundImages = [
    'images/city-1.jpg',
    'images/city-2.jpg',
    'images/city-3.jpg',
    'images/city-4.jpg',
    'images/city-5.jpg'
];
```

### 2️⃣ Audio de fond (Optionnel mais recommandé)

- [ ] Téléchargez une musique libre de droits depuis :
  - Free Music Archive : https://freemusicarchive.org/
  - Incompetech : https://incompetech.com/
  - Bensound : https://www.bensound.com/
- [ ] Placez le fichier dans le dossier `audio/`
- [ ] Renommez-le en `loading-music.mp3` (ou modifiez le chemin dans `script.js`)
- [ ] Vérifiez la configuration dans `script.js` :

```javascript
const audioConfig = {
    enabled: true,
    volume: 0.3, // Ajustez selon vos préférences (0 à 1)
    fadeInDuration: 2000,
    file: 'audio/loading-music.mp3'
};
```

### 3️⃣ Personnalisation (Optionnel)

- [ ] Modifiez les tips dans `script.js` (tableau `tips`)
- [ ] Ajustez les couleurs dans `style.css` si nécessaire
- [ ] Testez dans votre navigateur en ouvrant `index.html`

## ✅ Vérification

Une fois configuré, votre écran de chargement devrait avoir :
- ✅ Des images qui changent toutes les 5 secondes
- ✅ De la musique qui se lance automatiquement (au premier clic)
- ✅ Des tips qui changent toutes les 3 secondes
- ✅ Une barre de progression animée

## 🎯 Exemple de structure finale

```
loading screen/
├── index.html
├── style.css
├── script.js
├── images/
│   ├── city-1.jpg
│   ├── city-2.jpg
│   ├── city-3.jpg
│   └── ...
├── audio/
│   └── loading-music.mp3
└── README.md
```

## 🆘 Problèmes courants

**Les images ne s'affichent pas ?**
- Vérifiez que les chemins dans `script.js` sont corrects
- Assurez-vous que les fichiers sont bien dans le dossier `images/`
- Vérifiez la console du navigateur pour les erreurs

**L'audio ne se lance pas ?**
- Les navigateurs bloquent la lecture automatique
- Cliquez n'importe où sur la page pour lancer l'audio
- Vérifiez que le fichier audio existe et que le chemin est correct

**Les transitions ne sont pas fluides ?**
- Réduisez la taille des images (< 2MB chacune)
- Utilisez des formats optimisés (JPG pour les images, MP3 pour l'audio)

## 📚 Documentation complète

Consultez les fichiers README dans chaque dossier pour plus de détails :
- `images/README.md` et `images/INSTRUCTIONS.md` pour les images
- `audio/README.md` pour l'audio
- `README.md` pour la documentation complète

---

**Bon setup ! 🎮**

