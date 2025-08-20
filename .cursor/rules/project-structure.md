# 📂 Structure du projet Capriati S.A.

Ce document décrit l'organisation et la structure du site de peinture Capriati S.A.

## 📂 Structure des dossiers principaux

```md
📦 capriati-sa-nextjs/
├─ 📚 .cursor/ # Configuration Cursor et règles
│  └─ 📚 rules/ # Documentation et règles du projet
│  │  ├─ ✍️ README.md # Endpoint des règles cursor
│  │  ├─ 📝 project-structure.md # Structure du projet
│  │  └─ 📝 ...
│  ├─ 🐳 .devcontainer/ # Dossier de containers Docker
│  │  ├─ ⚙️ .devcontainer.json # Fichier de configuration de containers
│  │  └─ 📝 ...
├─ 📂 .github/ # Dossier pour les configurations GitHub
│  ├─ ⚙️ .dependabot.yml/ # Fichier de dépenendances
│  └─ 📂 .workflow/ # Dossier pour les workflows
│  │  ├─ ⚙️ ci.yml # Configuration de développement
│  │  ├─ ⚙️ deploy.yml # Configuration de déploiement
│  │  └─ ...
├─ 📂 .vscode/ # Dossier pour les configurations VSCode
│  ├─ ⚙️ extensions.json # Liste des extensions
│  ├─ ⚙️ launch.json # Configuration du lancement VSCode
│  ├─ ⚙️ settings.json # Configuration VSCode
│  │  └─ ...
├─ 🌐 public/ # Fichiers statiques
├─ 🗄️ src/ # Code source principal
│  │  ├─ 📂 __registry__/ # Dossier de registre de composants Shadcn (évaluation de l'utilité plus tard)
│  │  ├─ 📱 app/ # Pages de l'application
│  │  │  ├─ 📂 about/ # Page À propos de l’entreprise
│  │  │  ├─ 📂 contact/ # Page Contact
│  │  │  ├─ 📂 services/ # Catalogue des services de peinture
│  │  │  │  └─ 📂 [slug] # slug pour les services
│  │  │  │  │  ├─ 📝 layout.tsx # Layout des services
│  │  │  │  │  └─ 📝 page.tsx # Page pour le service selectionné
│  │  │  ├─ 📂 works/ # Travaux effectués
│  │  │  │  │  ├─ 📝 layout.tsx # Layout des travaux
│  │  │  │  │  └─ 📝 page.tsx # Page pour les travaux
│  │  │  │  └─ 📂 [slug] # slug pour les travaux
│  │  │  │  │  ├─ 📝 layout.tsx # Layout des travaux selectionnés
│  │  │  │  │  └─ 📝 page.tsx # Page pour le travail effectué
│  │  │  ├─ 📝 layout.tsx # Layout principal
│  │  │  ├─ 📝 page.tsx # Page d'accueil
│  │  │  └─ 🎨 globals.css # Endpoint des styles et layer global
│  │  ├─ 🧩 components/ # Composants React
│  │  │  ├─ 📂 demo/ # Composants pour la page d'exemples
│  │  │  │  ├─ 🧩 alert.tsx
│  │  │  │  ├─ 🧩 button.tsx
│  │  │  │  └─ 🧩 ...
│  │  │  ├─ 📂 pages/ # Composants spécifiques aux pages
│  │  │  │  ├─ 📂 home/ # Section page d'Accueil
│  │  │  │  │  │  ├─ 🧩 HomeHero.tsx # Hero de la page Home
│  │  │  │  │  │  ├─ 🧩 ServicesCards.tsx # Section des Services
│  │  │  │  │  │  └─ 🧩 ...
│  │  │  │  │  ├─ 📂 contact/ # Sections page Contact
│  │  │  │  │  │  ├─ 🧩 ContactForm.tsx # Section du formulaire
│  │  │  │  │  │  ├─ 🧩 GoogleMaps.tsx # Section Google Maps
│  │  │  │  │  │  └─ 🧩 ...
│  │  │  ├─ 📂 shared/ # Composants réutilisables personnalisés
│  │  │  │  ├─ 🧩 Alert.tsx
│  │  │  │  ├─ 🧩 Button.tsx
│  │  │  │  └─ 🧩 ...
│  │  │  ├─ 📂 ui/ # Composants Shadcn UI de l'application
│  │  │  │  ├─ 📂 variants/ # Configuration des variants (exportables)
│  │  │  │  │  ├─ ✍️ README.md # Informations pour les variants CVA et TV
│  │  │  │  │  ├─ 🔷 index.ts # Endpoint des variants
│  │  │  │  │  ├─ 🔷 alert.ts # Extension variants alert.tsx de Shadcn
│  │  │  │  │  └─ 🔷 ...
│  ├─ 🎣 hooks/ # Hooks de l'application
│  │  ├─ 🔷 use-meta-color.ts # Hook pour gestion des couleurs
│  ├─ 🔧 lib/ # Utilitaires et configurations
│  │  ├─ 🔧 sanity/ # Configuration Sanity
│  │  └─ 🔧 resend/ # Configuration Resend
│  ├─ 📂 registry/ # Dossier de registre de composants Shadcn (évaluation de l'utilité plus tard)
│  │  └─ ...
│  ├─ 🎨 styles/ # Styles et système de design
│  │  ├─ 📂 fluid/ # Système de typographie et espacements fluides
│  │  │  ├─ 🎨 typography.css # Système typographique (calculs et utilitaires Tailwind)
│  │  │  └─ 🎨 spacing.css # Système d'espacements (calculs et utilitaires Tailwind)
│  │  └─ 📂 variables/ # Variables de design
│  │  │  ├─ 🎨 index.css # Endpoint des variables
│  │  │  ├─ 🎨 shadcn.css # Variables Shadcn
│  │  │  ├─ 🎨 palette.css # Charte couleur pour tailwind
│  │  │  └─ 🎨 fluid-variables.css # Variables du système fluide de Utopia
│  │  └─ 🎨 santity.css # CSS du CMS
│  └─ 🟦 types/ # Types TypeScript partagés
├─ 🧰 tools/
│  │  ├─ 🛠️ check-caret-deps.js # Check des versions de packages non fixées
│  │  ├─ 🛠️ critical-packages.js # Liste des packages critiques
│  │  ├─ 🛠️ fix-caret-deps.js # Fixe les versions de packages non critiques
│  │  └─ 🛠️ ...
├─ 🗃️ vendor/ # Dépendances tierces
│  └─ 📂 shadcn/
│  │  └─ 📂 __registry__/
│  │  │  │  ├─ 🧩 alert.tsx
│  │  │  │  ├─ 🧩 button.tsx
│  │  │  │  └─ 🧩 ...
│ # liste des fichiers racine ci-dessous
├─ ⚙️ .cspell.json
├─ 📚 cursorrules.md
├─ ⚙️ .editorconfig
├─ ⚙️ .eslintrc.json
├─ ⚙️ .gitignore
├─ ⚙️ .npmrc
├─ ⚙️ .prettierignore
├─ ⚙️ .prettierrc.json
├─ ⚙️ components.json
├─ ✍️ CONTRIBUTING.md
├─ ⚙️ Dockerfile
├─ ⚙️ Dockerfile.bun
├─ ⚙️ eslint.config.mjs
├─ ✍️ LICENSE.md
├─ ⚙️ next-env.d.ts
├─ 🔒 package-lock.json
├─ ⚙️ package.json
├─ 🔒 pnpm-lock.yaml
├─ ⚙️ postcss.config.mjs
├─ ✍️ README.md # README principal
├─ ⚙️ robots.txt
├─ ⚙️ tsconfig.ci.json
└─ ⚙️ tsconfig.json
```

## 📂 Détails des répertoires

### 📂 `/src/app`

Pages de l'application Next.js avec :

- 📂 `about/` : Page À propos de Capriati S.A
  - 📝 `page.tsx` : Contenu de la page
- 📂 `contact/` : Page Contact
  - 📝 `page.tsx` : Formulaire de contact et Google Maps
- 📂 `services/` : Routing des services
  - 📂 `[slug]/` : Slug pour les services
    - 📝 `page.tsx` : Page de service
    - 📝 `layout.tsx` : Layout spécifique au service
- 📂 `works/` : Page Structure
  - 📝 `page.tsx` : Présentation des travaux
  - 📝 `layout.tsx` : Layout spécifique aux travaux
  - 📂 `[slug]/` : Slug pour les travaux
    - 📝 `page.tsx` : Page de travaux
    - 📝 `layout.tsx` : Layout spécifique au travaux selectionné
- 📝 `layout.tsx` : Layout principal de l'application
- 📝 `page.tsx` : Page d'accueil
- 📝 `globals.css` : Styles globaux

### 🎨 `/src/styles`

Le système de styles est organisé de manière modulaire avec :

1. **Structure des dossiers** :

```md
│  ├─ 🎨 styles/ # Styles et système de design
│  │  ├─ 📂 fluid/ # Système de typographie et espacements fluides
│  │  │  ├─ 🎨 typography.css # Système typographique (calculs et utilitaires Tailwind)
│  │  │  └─ 🎨 spacing.css # Système d'espacements (calculs et utilitaires Tailwind)
│  │  └─ 📂 variables/ # Variables de design
│  │  │  ├─ 🎨 index.css # Endpoint des variables
│  │  │  ├─ 🎨 shadcn.css # Variables Shadcn
│  │  │  ├─ 🎨 palette.css # Charte couleur pour tailwind
│  │  │  └─ 🎨 fluid-variables.css # Variables du système fluide de Utopia
│  │  └─ 🎨 santity.css # CSS du CMS
```

2. **Point d'entrée** :
   - Tous les styles sont importés via `src/app/globals.css`
   - Les composants n'importent pas directement de styles

> Note: Les détails complets du système de design seront documentés dans `project-design.md`

### 🧩 `/src/components`

Composants React organisés en :

- 🧩 `ui/` : Composants Shadcn UI de base
  - 🧩 Boutons, cartes, formulaires
  - 🧩 Navigation et layout
  - 🧩 Composants interactifs

> Dans le dossier `ui/variants/`, ce trouvent toutes les configurations pour les composants `ui/` exportés pour être customisés et exportés

- 🧩 `shared/` : Composants custom et réutilisables
  - 🧩 `Header.tsx` : En-tête du site
  - 🧩 `Footer.tsx` : Pied de page
  - 🧩 `Navigation.tsx` : Menu principal
- 🧩 `pages/` : Composants spécifiques aux pages
  - 🧩 `home/` : Composants page d'accueil
  - 🧩 `contact/` : Composants formulaire
  - 🧩 `service/` : Composants services

## 📝 Conventions de nommage

### 📝 Fichiers

- 🧩 Components: `PascalCase.tsx` (ex: `Header.tsx`, `ContactForm.tsx`)
- 🔧 Utilitaires: `camelCase.ts` (ex: `sanityClient.ts`, `resendClient.ts`)
- 🎨 Styles: `kebab-case.css` (ex: `globals.css`, `fluid-variables.css`)
- ⚙️ Config: `kebab-case.ts` (ex: `tailwind.config.ts`, `sanity.config.ts`)
- 📝 Pages: `page.tsx` et `layout.tsx` (ex: `about/page.tsx`, `contact/layout.tsx`)

## 📦 Organisation des imports

Les imports sont organisés selon le plugin [@trivago/prettier-plugin-sort-imports](https://github.com/trivago/prettier-plugin-sort-imports) et la configuration correspondante dans les fichiers [.prettier.json](../../.prettierrc.json).

## 📝 Conventions d'imports de styles

1. **Point d'entrée unique** :
   - Tous les imports de styles sont gérés dans `src/app/globals.css`
   - Les composants n'importent pas directement de styles

2. **Structure des imports** :

   ```css
   /* 1. Base */
   @import 'tailwindcss';
   @plugin "tailwindcss-animate";

   /* 2. Variables */
   @import '../styles/variables/index.css';

   /* 3. Utilitaires fluides */
   @import '../styles/fluid/spacing.css';
   @import '../styles/fluid/typography.css';
   ```

3. **Organisation des variables** :
   - Utiliser `index.css` dans les sous-dossiers pour regrouper les imports si possible.
   - Exemple : `variables/index.css` importe shadcn.css, palette.css, etc.

>Les imports peuvent avoir de la peine a être acceptés via un index.

## 🛠️ Scripts disponibles

1. **Fichier package.json** :

```json
{
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "next lint",
    "clean": "rm -rf .next",
    "clean:modules": "rm -rf node_modules",
    "refresh": "pnpm clean && pnpm dev",
    "rebuild": "pnpm clean && pnpm build",
    "reset": "pnpm clean && pnpm clean:modules && pnpm install --prefer-offline",
    "lint:fix": "eslint --fix \"src/**/*.{js,jsx,ts,tsx}\"",
    "format": "prettier --write \"src/**/*.{js,jsx,ts,tsx}\"",
    "update-lock": "pnpm install --prefer-offline",
    "install:timeout": "pnpm install --network-timeout 100000",
    "install:registry": "pnpm install --registry=https://registry.npmjs.org/",
    "cache:clean": "pnpm store prune",
    "check-deps": "depcheck || true",
    "check:pnpm": "pnpm --version",
    "update:deps": "pnpm update --latest --interactive",
    "verify": "pnpm verify-store"
  }
}
```

2. **Détail des scripts** :

- **Commandes Next.js** :
  - `dev` : `next dev` - Démarre le serveur de développement
  - `build` : `next build` - Construit l'application pour la production
  - `start` : `next start` - Démarre l'application en production
  - `lint` : `next lint` - Vérifie le code avec ESLint
  - `lint:fix` : `eslint --fix "src/**/*.{js,jsx,ts,tsx}"` - Corrige automatiquement les erreurs ESLint

- **Commandes de nettoyage** :
  - `clean` : `rm -rf .next` - Nettoie le cache Next.js
  - `clean:modules` : `rm -rf node_modules` - Nettoie les dépendances
  - `refresh` : `pnpm clean && pnpm dev` - Nettoie et redémarre en dev
  - `rebuild` : `pnpm clean && pnpm build` - Nettoie et reconstruit
  - `cache:clean` : `pnpm store prune` - Nettoie le cache pnpm

- **Commandes d'installation** :
  - `reset` : `pnpm clean && pnpm clean:modules && pnpm install --prefer-offline` - Réinitialise complètement
  - `update-lock` : `pnpm install --prefer-offline` - Met à jour le lockfile
  - `install:timeout` : `pnpm install --network-timeout 100000` - Installation avec timeout étendu
  - `install:registry` : `pnpm install --registry=https://registry.npmjs.org/` - Installation depuis npm

- **Commandes de vérification** :
  - `check-deps` : `depcheck || true` - Vérifie les dépendances inutilisées
  - `check:pnpm` : `pnpm --version` - Vérifie la version de pnpm
  - `verify` : `pnpm verify-store` - Vérifie l'intégrité du store pnpm

- **Commandes de formatage** :
  - `format` : `prettier --write "src/**/*.{js,jsx,ts,tsx}"` - Formate le code source

- **Commandes de mise à jour** :
  - `update:deps` : `pnpm update --latest --interactive` - Met à jour les dépendances

## 📦 Dépendances principales

- 📂 Next.js 15.x
- 🔧 React 19.x
- 🔷 TypeScript 5.x
- 🎨 Tailwind CSS 4.x
- 🧩 Shadcn UI
- 🔧 Sanity
- 🔧 Resend
