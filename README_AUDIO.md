# 🎵 Problème Audio CORS - Solution

## ⚠️ Problème

Si vous voyez cette erreur :
```
Access to audio at 'file:///...' has been blocked by CORS policy
```

C'est normal ! Les navigateurs bloquent l'accès aux fichiers audio en mode `file://` pour des raisons de sécurité.

## ✅ Solution

Vous devez utiliser un **serveur HTTP local** au lieu d'ouvrir directement le fichier HTML.

### Option 1 : Python (Recommandé)

1. Ouvrez un terminal dans le dossier `loading screen`
2. Exécutez :
```bash
python -m http.server 8000
```
3. Ouvrez dans votre navigateur : `http://localhost:8000`

### Option 2 : Node.js

1. Installez http-server (une seule fois) :
```bash
npm install -g http-server
```

2. Dans le dossier `loading screen`, exécutez :
```bash
http-server -p 8000
```

3. Ouvrez : `http://localhost:8000`

### Option 3 : PHP

```bash
php -S localhost:8000
```

### Option 4 : VS Code Live Server

Si vous utilisez VS Code :
1. Installez l'extension "Live Server"
2. Clic droit sur `index.html` → "Open with Live Server"

## 🎯 Pour la Production

En production, votre site sera déjà sur un serveur HTTP (https://), donc l'audio fonctionnera automatiquement.

## 🔇 Désactiver l'audio

Si vous ne voulez pas utiliser de serveur local, vous pouvez désactiver l'audio dans `script.js` :

```javascript
const audioConfig = {
    enabled: false, // Désactive l'audio
    // ...
};
```

---

**Note** : Le code détecte automatiquement le mode `file://` et désactive l'audio pour éviter les erreurs dans la console.

