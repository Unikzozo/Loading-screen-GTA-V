# 🎵 Audio - Loading Screen

Placez votre fichier audio de fond dans ce dossier pour qu'il soit joué automatiquement pendant le chargement.

## 📋 Instructions

1. **Ajoutez votre fichier audio** dans ce dossier (`audio/`)
   - Formats supportés : `.mp3`, `.ogg`, `.wav`
   - Nom recommandé : `loading-music.mp3`
   - Taille recommandée : < 5MB pour de meilleures performances

2. **Modifiez le fichier `script.js`** :
   - Ouvrez `script.js`
   - Trouvez la section `audioConfig` (ligne ~2)
   - Modifiez le chemin du fichier si nécessaire :
   
```javascript
const audioConfig = {
    enabled: true,
    volume: 0.3, // Volume entre 0 et 1 (30%)
    fadeInDuration: 2000, // Fade in de 2 secondes
    file: 'audio/loading-music.mp3' // Votre fichier
};
```

## 🎵 Suggestions de musique

Pour un style GTA V authentique, utilisez :
- Musique ambient/électronique
- Hip-hop/rap instrumental
- Musique de fond urbaine
- Sons d'ambiance de ville

## ⚠️ Notes importantes

- **Politique des navigateurs** : Les navigateurs modernes bloquent la lecture automatique de l'audio. L'audio se lancera automatiquement au premier clic/interaction de l'utilisateur.
- **Volume** : Le volume par défaut est réglé à 30% (0.3) pour ne pas être trop fort.
- **Fade in** : L'audio démarre avec un fade in de 2 secondes pour une transition douce.
- **Loop** : L'audio est configuré pour boucler automatiquement.

## 🔧 Contrôles via JavaScript

```javascript
// Changer le volume (0 à 1)
window.loadingScreen.setAudioVolume(0.5);

// Lire l'audio
window.loadingScreen.playAudio();

// Mettre en pause
window.loadingScreen.pauseAudio();

// Arrêter avec fade out
window.loadingScreen.stopAudio();
```

## 📝 Sources de musique libre de droits

- **Free Music Archive** : https://freemusicarchive.org/
- **Incompetech** : https://incompetech.com/
- **Bensound** : https://www.bensound.com/
- **YouTube Audio Library** : https://www.youtube.com/audiolibrary

## ⚖️ Droit d'auteur

Assurez-vous d'utiliser uniquement de la musique libre de droits ou pour laquelle vous avez obtenu les autorisations nécessaires.

