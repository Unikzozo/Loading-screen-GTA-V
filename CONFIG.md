# ⚙️ Configuration Rapide

## 🎯 Configuration du Serveur

Ouvrez `script.js` et modifiez la section `serverConfig` :

```javascript
const serverConfig = {
    name: "Your Server Name", // Changez ceci
    logo: "logo/server-logo.png", // Chemin vers votre logo (optionnel)
};
```

## 🌐 Configuration de la Langue

### Méthode 1 : Dans le code

Modifiez dans `script.js` :
```javascript
let currentLanguage = 'fr'; // 'fr' pour français, 'en' pour anglais
```

### Méthode 2 : Via JavaScript

```javascript
// Changer en français
window.loadingScreen.setLanguage('fr');

// Changer en anglais
window.loadingScreen.setLanguage('en');
```

## 🎵 Configuration Audio

**IMPORTANT** : L'audio nécessite un serveur HTTP pour fonctionner (pas file://).

### Utiliser un serveur local :

**Python** :
```bash
python -m http.server 8000
```
Puis ouvrez : `http://localhost:8000`

**Node.js** (avec http-server) :
```bash
npx http-server -p 8000
```

**PHP** :
```bash
php -S localhost:8000
```

### Désactiver l'audio :

Dans `script.js` :
```javascript
const audioConfig = {
    enabled: false, // Désactive l'audio
    // ...
};
```

## 🖼️ Configuration des Images

Modifiez le tableau `backgroundImages` dans `script.js` :

```javascript
const backgroundImages = [
    'images/city-1.png',
    'images/city-2.png',
    'images/city-3.png',
    'images/city-4.png'
];
```

## 📝 Personnalisation Avancée

### Changer le nom du serveur dynamiquement :

```javascript
window.loadingScreen.setServerName("Mon Super Serveur");
```

### Changer le logo dynamiquement :

```javascript
window.loadingScreen.setServerLogo("logo/nouveau-logo.png");
```

### Ajouter des tips personnalisés :

```javascript
window.loadingScreen.addTip("Votre conseil personnalisé");
```

---

**Note** : Pour un usage en production, utilisez toujours un serveur HTTP (pas file://) pour éviter les problèmes CORS.

