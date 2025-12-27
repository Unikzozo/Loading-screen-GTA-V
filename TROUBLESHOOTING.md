# 🔧 Dépannage - Problèmes courants

## 🖼️ Problèmes avec les images

### Les images PNG ne s'affichent pas
✅ **Solution** : Le code supporte maintenant automatiquement PNG et JPG. Assurez-vous que :
- Les fichiers sont bien dans le dossier `images/`
- Les noms de fichiers dans `script.js` correspondent exactement aux noms réels
- Vérifiez la console du navigateur (F12) pour les erreurs

### Les images sont floues
✅ **Solution** : Utilisez des images en haute résolution (1920x1080 minimum)

## 🎵 Problèmes avec l'audio MP3

### L'audio ne se lance pas automatiquement
✅ **C'est normal !** Les navigateurs modernes bloquent la lecture automatique.
- **Solution** : Cliquez n'importe où sur la page pour lancer l'audio
- L'audio se lancera automatiquement au premier clic/interaction

### L'audio ne se lance même pas après un clic
✅ **Vérifications** :
1. Vérifiez que le fichier existe bien : `audio/loading-music.mp3`
2. Vérifiez la console du navigateur (F12) pour les erreurs
3. Assurez-vous que `audioConfig.enabled = true` dans `script.js`
4. Vérifiez que le chemin dans `audioConfig.file` est correct

### L'audio est trop fort/faible
✅ **Solution** : Modifiez le volume dans `script.js` :
```javascript
const audioConfig = {
    volume: 0.3, // Changez cette valeur (0 = silencieux, 1 = maximum)
};
```

### L'audio se coupe ou bug
✅ **Solutions** :
- Vérifiez que le fichier MP3 n'est pas corrompu
- Réduisez la taille du fichier (< 5MB recommandé)
- Essayez de convertir le MP3 avec un autre outil

## 🐛 Autres problèmes

### Rien ne s'affiche
✅ **Vérifications** :
- Ouvrez la console du navigateur (F12)
- Vérifiez les erreurs
- Assurez-vous que tous les fichiers sont dans le bon dossier

### Les transitions ne sont pas fluides
✅ **Solutions** :
- Réduisez la taille des images (< 2MB chacune)
- Utilisez des formats optimisés (JPG pour les photos, PNG pour les graphiques)

### Le chargement est trop rapide/lent
✅ **Solution** : Modifiez les valeurs dans la fonction `simulateLoading()` dans `script.js`

## 📞 Aide supplémentaire

Si le problème persiste :
1. Ouvrez la console du navigateur (F12)
2. Notez les erreurs affichées
3. Vérifiez que tous les fichiers sont présents
4. Testez avec un autre navigateur

---

**Note** : Pour l'audio, si vous ouvrez la page directement depuis le disque (file://), certains navigateurs peuvent bloquer l'audio. Utilisez un serveur local si possible.

