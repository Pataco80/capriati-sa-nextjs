# 🛠️ Configuration du Projet

Ce document détaille la configuration technique du projet Capriati S.A.

## 📦 Environnement de Développement

### DevContainer

Le projet utilise VS Code DevContainer pour garantir un environnement de développement cohérent.

```json
{
  "name": "Capriati S.A. - Dev Environment",
  "image": "mcr.microsoft.com/devcontainers/typescript-node:1-22-bookworm"
}
```

#### 🔧 Caractéristiques principales

1. **Node.js et TypeScript**
   - Node.js 22.x
   - TypeScript 5.x
   - Support ESM natif

2. **Gestionnaire de paquets**
   - PNPM comme gestionnaire principal
   - Configuration via feature DevContainer

   ```json
   "features": {
     "ghcr.io/devcontainers-contrib/features/pnpm:2": {
       "version": "latest"
     }
   }
   ```

3. **Ports exposés**
   - 3000 : Next.js
   - 3333 : Sanity Studio

### 🧩 Extensions VS Code

Extensions automatiquement installées :

| Extension       | Utilité                           |
| --------------- | --------------------------------- |
| ESLint          | Linting du code                   |
| Prettier        | Formatage automatique             |
| Tailwind CSS    | Support classes et autocomplétion |
| Auto Close Tag  | Fermeture automatique JSX         |
| Better Comments | Commentaires améliorés            |
| DotENV          | Support fichiers .env             |
| Import Cost     | Taille des imports                |
| Todo Tree       | Gestion des TODO                  |
| Sanity          | Support Sanity Studio             |

### ⚙️ Configuration VS Code

```json
{
  "editor.formatOnSave": true,
  "editor.defaultFormatter": "esbenp.prettier-vscode",
  "editor.codeActionsOnSave": {
    "source.fixAll.eslint": true
  }
}
```

## 🚀 Scripts de Développement

| Script  | Description              | Utilisation  |
| ------- | ------------------------ | ------------ |
| `dev`   | Serveur de développement | `pnpm dev`   |
| `build` | Build production         | `pnpm build` |
| `test`  | Tests (par la suite)     | `pnpm test`  |
| `lint`  | Vérification ESLint      | `pnpm lint`  |

## 📊 Tests (par la suite)

Configuration Vitest pour les tests :

```json
{
  "test": {
    "environment": "jsdom",
    "coverage": {
      "provider": "v8",
      "reporter": ["text", "json", "html"]
    }
  }
}
```

### Structure des tests

```md
src/
└── tests/
├── components/
├── utils/
└── pages/
```

## 🔒 Sécurité et Performance

### Volumes Docker

```json
"mounts": [
  "source=${localWorkspaceFolderBasename}-node_modules,target=${containerWorkspaceFolder}/node_modules,type=volume",
  "source=${localWorkspaceFolderBasename}-next,target=${containerWorkspaceFolder}/.next,type=volume"
]
```

### Configurations Docker

Le projet propose deux configurations Docker optimisées :

#### 1. Configuration Node.js (Dockerfile)

```dockerfile
FROM node:22.14.0-alpine
# Configuration standard Node.js
- Compatibilité multi-gestionnaires (pnpm, yarn, npm)
- Optimisé pour la production Next.js
- Sécurité renforcée (utilisateur nextjs)
```

#### 2. Configuration Bun (Dockerfile.bun)

```dockerfile
FROM oven/bun:1.2.12-alpine
# Configuration optimisée Bun
- Runtime JavaScript moderne et rapide
- Image plus légère
- Performance optimisée
```

#### Commandes Docker

```bash
# Configuration Node.js
docker build -t capriati .
docker run -p 3000:3000 capriati

# Configuration Bun
docker build -f Dockerfile.bun -t capriati-bun .
docker run -p 3000:3000 capriati-bun
```

#### Bonnes Pratiques Docker

- Images multi-stages pour optimisation
- Utilisateur non-root pour la sécurité
- Healthchecks pour la surveillance
- Variables d'environnement configurables
- Labels pour la maintenance

### Variables d'Environnement

```json
"containerEnv": {
  "NEXT_TELEMETRY_DISABLED": "1",
  "NEXT_SHARP_PATH": "/tmp/node_modules/sharp"
}
```

## 🚦 CI/CD

### GitHub Actions

- Tests automatisés
- Vérification du linting
- Build de validation
- Déploiement sur Vercel

## 📱 Développement Mobile

### Responsive Design

- Mobile First
- Breakpoints Tailwind
- Testing multi-devices

## 🔍 Debugging

### Outils disponibles

1. **VS Code Debugger**
   - Configuration pour Next.js
   - Points d'arrêt
   - Console améliorée

2. **React DevTools**
   - Inspection des composants
   - Analyse des performances
   - Profiling

## 📖 Documentation

### Standards

- JSDoc pour les fonctions
- README dans chaque dossier
- Types TypeScript documentés

### Génération

- Documentation automatique
- Tests comme documentation

## 🎯 Bonnes Pratiques

1. **Performance**
   - Optimisation des images
   - Code splitting
   - Lazy loading

2. **Sécurité**
   - Utilisateur non-root
   - Variables d'environnement
   - Dépendances sécurisées

3. **Maintenance**
   - Code formaté
   - Tests à jour (lors de la mise en place)
   - Documentation maintenue

## 📦 Dépendances

### 📦 Dépendances Shadcn UI à installer

- Aspect Ratio, Button, Card, Dropdown Menu, Form, Input, Label, Separator, Sheet, Skeleton, Textarea, Tooltip
- Suppléments : @hookform/resolvers, class-variance-authority, clsx, react-hook-form, zod
- Pour le Drawer mobile : vaul

**Commandes :**
npx shadcn-ui@latest add button card ... (pour chaque composant)
pnpm add @hookform/resolvers class-variance-authority clsx react-hook-form zod
pnpm add vaul # si Drawer utilisé

> Voir la doc pour les packages Radix, analytics, rimraf, ts-morph selon vos besoins.

### 🔒 Sécurisation des dépendances critiques

Le projet utilise des scripts personnalisés dans le dossier `/tools` pour garantir la stabilité des dépendances essentielles (Next.js, React, Tailwind, etc.).

- **Liste centralisée** : Les packages critiques à surveiller sont listés dans `/tools/critical-packages.js`. Modifiez ce fichier pour adapter la politique à votre projet.
- **Vérification automatique** :
  - Le script `/tools/check-caret-deps.js` vérifie que chaque dépendance critique est installée avec un caret (`^`).
  - Ce script est exécuté automatiquement en pre-commit via `simple-git-hooks`.
  - Si une dépendance critique n'est pas conforme, le commit est bloqué.
- **Fixation manuelle** :
  - Le script `/tools/fix-caret-deps.js` permet de fixer (enlever le caret) uniquement sur les packages critiques, pour "geler" les versions lors d'une release stable.
  - À lancer manuellement si besoin.
- **Packages optionnels** :
  - Les dépendances non listées dans `critical-packages.js` ne sont pas contrôlées et peuvent être installées, supprimées ou upgradées librement.

**Exemple d'évolution** :

- Pour sécuriser un nouveau package (ex : galerie), ajoutez son nom dans `critical-packages.js`.
- Pour retirer un contrôle, supprimez-le de la liste.

**Documentation pour les contributeurs** :

- Avant de committer, assurez-vous que les versions des packages critiques sont conformes à la politique du projet.
- Pour fixer les versions critiques (avant une release), lancez :

  ```bash
  pnpm run deps:fix-caret
  ```

## 🆘 Support

Pour toute question sur la configuration :

1. Consulter cette documentation
2. Vérifier les fichiers de configuration
3. Contacter l'équipe de développement

> Pour toute question sur la configuration, contacter Ricardo Do Vale.
