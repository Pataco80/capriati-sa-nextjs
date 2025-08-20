# 📚 Capriati S.A. – Peinture & Décoration

![MIT License](https://img.shields.io/badge/license-MIT-blue) [![TypeScript](https://badgen.net/badge/icon/typescript?icon=typescript&label)](https://typescriptlang.org) ![ESLint](https://img.shields.io/badge/code%20style-eslint-brightgreen)

Site web de l’entreprise de peinture Capriati S.A., développé avec Next.js 15 et TypeScript.

## 🚀 Stack technique

- **Framework**: [Next.js 15](https://nextjs.org/)
- **Langage**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS V4](https://tailwindcss.com/)
- **UI Components**: [Shadcn UI V4](https://ui.shadcn.com/)
- **Animations**: Framer Motion
- **CMS**: [Sanity](https://www.sanity.io/)
- **Email**: [Resend](https://resend.com/)
- **Déploiement**: [Vercel](https://vercel.com/)

---

## 📦 Installation

```bash
pnpm install
pnpm dev
```

> Pour toute configuration avancée (Docker, DevContainer, variables d’environnement, etc.), voir [.cursor/rules/project-configuration.md](.cursor/rules/project-configuration.md).
>
> Les Cloud IDE (Codespaces, Gitpod, etc.) ne sont pas supportés par défaut.
>
> Une liste complête des scripts disponibles du projet sont mentionnées dans le [package.json](package.json).

### 📦 Dépendances du projet

Ce projet utilise des dépendances spécifique à des bibliothèques et services tiers tels que Shadcn, Tailwind, React Hook Form, React Photo Album et Yet Another React Lightbox, ainsi que Sanity pour le CMS.

Pour des détails sur d'autres dépendances spécifiques, veuillez consulter la documentation relative dans [.cursor/rules/project-configuration.md](.cursor/rules/project-configuration.md)

### 🔒 Sécurisation des dépendances critique

Le projet utilise des scripts personnalisés dans le dossier `/tools` pour garantir la stabilité des dépendances essentielles (Next.js, React, Tailwind, etc.).

- Pour plus de détails, consultez [.cursor/rules/project-configuration.md](.cursor/rules/project-configuration.md).
- Vous trouverez la liste des dépendances dans [/tools/critical-packages.js](/tools/critical-packages.js). Modifiez ce fichier pour adapter la politique à votre projet.

---

## 📁 Structure du Projet

```md
📦 capriati-sa/
├─ 📚 .cursor/             # Règles, conventions, doc interne
│  └─ 📚 rules/
├─ 🌐 public/              # Fichiers statiques
├─ 🗄️ src/
│  ├─ 📱 app/              # Pages, layouts, templates
│  ├─ 🧩 components/       # UI, shared, pages
│  ├─ 🎣 hooks/            # Hooks custom
│  ├─ 🔧 lib/              # Sanity, resend, utils
│  ├─ 🎨 styles/           # CSS, variables
│  ├─ 🟦 types/            # Types partagés
│  └─ ✅ tests/            # Tests unitaires
├─ 🧰 tools/               # Outils utilitaires
├─ 🗃️ vendor/              # Dossier de registre partagé
├─ ⚙️ .env.local           # Variables d’environnement
├─ ⚙️ .eslintrc.json       # Config ESLint
├─ ⚙️ .prettierrc          # Config Prettier
├─ ⚙️ tailwind.config.ts
├─ ⚙️ next.config.mjs
├─ ⚙️ package.json
├─ 🔒 pnpm-lock.yaml
└─ ✍️ README.md
```

---

## 🛠️ Scripts principaux

- `pnpm dev` – Serveur de développement
- `pnpm build` – Build production
- `pnpm lint` – Lint du code
- `pnpm format` – Formatage Prettier

_(Voir tous les scripts dans `package.json`ou [project-configuration.md](./.cursor/rules/project-configuration.md))_

---

## 🧩 Extensions VS Code recommandées

- [**ESLint**](https://marketplace.visualstudio.com/items?itemName=dbaeumer.vscode-eslint) – Linting du code
- [**Prettier**](https://marketplace.visualstudio.com/items?itemName=esbenp.prettier-vscode) – Formatage automatique
- [**Tailwind CSS**](https://marketplace.visualstudio.com/items?itemName=bradlc.vscode-tailwindcss) – Autocomplétion classes Tailwind
- [**DotENV**](https://marketplace.visualstudio.com/items?itemName=mikestead.dotenv) – Support fichiers .env
- [**Auto Close Tag**](https://marketplace.visualstudio.com/items?itemName=formulahendry.auto-close-tag) – Fermeture automatique JSX
- [**Import Cost**](https://marketplace.visualstudio.com/items?itemName=wix.vscode-import-cost) – Taille des imports
- [**Todo Tree**](https://marketplace.visualstudio.com/items?itemName=Gruntfuggly.todo-tree) – Gestion des TODO
- [**Sanity**](https://marketplace.visualstudio.com/items?itemName=sanity-io.vscode-sanity) – Support Sanity Studio

---

## 📚 Documentation interne

Ce projet à été conçu avec Cursor. Afin d'éviter la redondance de la documentation, toutes les conventions, workflows, et règles détaillées sont dans [.cursorrules.md](.cursorrules.md) et `.cursor/rules/*` pour être à la fois disponibles pour les developpeurs et les potentiels agent IA.

Le fichier [.cursor/rules/README.md](.cursor/rules/README.md) sert de endpoint pour les spécifications des rêgles cursor.

---

## 🚦 Déploiement

Automatique sur Vercel (`main`).

---

## 📞 Contact

Ricardo Do Vale

---

> ℹ️ Pour toute contribution, merci de lire [.cursorrules.md](.cursorrules.md) avant de commencer.

---

### Starter du projet

Ce projet a été inspiré du template [nextjs-15-starter-shadcn](https://github.com/siddharthamaity/nextjs-15-starter-shadcn) de [Siddhartha Maity](https://github.com/siddharthamaity)

> Comme cité dans son répository:
> Ceci est la version Tailwind pour Next.js 15 Starter, vous pourriez également être intéressé par d'autres modèles -
>
> - [Next.js 15 Starter Core](https://github.com/SiddharthaMaity/nextjs-15-starter-core)
> - [Next.js 15 Starter with Tailwind CSS](https://github.com/siddharthamaity/nextjs-15-starter-tailwind)
>
> Vous pouvez aussi consulter sa démo sur Vercel, [Next.js 15 Starter (shadcn)](https://nextjs-15-starter-shadcn.vercel.app/)
>
> P.S. N'hésitez pas à liker son répository 😉, ça fait toujours plaisir.

---

### Licence

Ce projet est sous licence MIT. Consultez le fichier [LICENSE](LICENSE.md) pour plus de détails.
