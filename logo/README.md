# 🎨 Logo du Serveur

Placez votre logo de serveur dans ce dossier.

## 📋 Instructions

1. **Ajoutez votre logo** dans ce dossier (`logo/`)
   - Formats supportés : `.png`, `.jpg`, `.svg`
   - Nom recommandé : `server-logo.png`
   - Taille recommandée : 200x100px ou ratio similaire
   - Fond transparent recommandé pour les PNG

2. **Modifiez le fichier `script.js`** :
   - Ouvrez `script.js`
   - Trouvez la section `serverConfig` (ligne ~2)
   - Modifiez le chemin du logo :
   
```javascript
const serverConfig = {
    name: "Your Server Name",
    logo: "logo/server-logo.png", // Votre logo
};
```

3. **Si vous n'avez pas de logo** :
   - Laissez `logo: ""` ou ne mettez pas de fichier
   - Le conteneur sera automatiquement masqué

## 🎨 Recommandations

- **Format** : PNG avec fond transparent (meilleur résultat)
- **Taille** : 200x100px ou ratio 2:1
- **Style** : Logo clair et lisible sur fond sombre
- **Poids** : < 500KB pour de meilleures performances

## 💡 Exemple

```
logo/
└── server-logo.png
```

Le logo apparaîtra en haut de l'écran de chargement avec un effet de lueur orange.

