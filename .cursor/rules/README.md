# 📚 Règles de Développement

Ce dossier contient les règles et conventions de développement pour le site de peinture Capriati S.A, développé avec **Next.JS 15**, **Tailwind CSS v4**, et **Shadcn UI**.

## 📁 Structure des fichiers

- [`.cursorrules.md`](../.cursorrules.md) – Règles globales du projet
- [`code-style.md`](./code-style.md) – Conventions de style de code
- [`components.md`](./components.md) – Règles pour les composants React
- [`project-design.md`](./project-design.md) – Système de design et UI
- [`project-configuration.md`](./project-configuration.md) – Configuration technique
- [`typescript.md`](./typescript.md) – Conventions TypeScript
- [`sanity.md`](./sanity.md) – Configuration Sanity

## 🔗 Liens entre les règles

```mermaid
graph TD
    A[.cursorrules.md] --> B[code-style.md]
    A[.cursorrules.md] --> B[code-style.md]
    A --> C[components.md]
    A --> D[project-design.md]
    A --> E[typescript.md]
    A --> F[project-configuration.md]
    A --> G[sanity.md]
    B --> C
    B --> E
    D --> C
    F --> B
    F --> C
    G --> F
```

## 📝 Description des fichiers

### `.cursorrules.md`

- Règles globales du projet
- Principes fondamentaux
- Workflow Git
- Structure du projet Next.js

### `code-style.md`

- Conventions d'indentation
- Formatage du code TS et TSX
- Nommage des variables
- Commentaires et documentation
- Formatage Prettier + ESLint

### `components.md`

- Structure des composants
- Props et types
- Server Components
- Styles et animations
- Bonnes pratiques React

### `project-design.md`

- Système de design
- Tailwind CSS v4
- Shadcn UI v4
- Typographie fluide
- Responsive design
- Accessibilité

### `project-configuration.md`

- Configuration DevContainer
- Extensions VS Code
- Scripts de développement
- Tests et debugging
- Sécurité et performance
- CI/CD et déploiement

### `typescript.md`

- Types et interfaces
- Génériques
- Props et composants
- Bonnes pratiques TypeScript

### `sanity.md`

- Configuration et utilisation de Sanity

## 🎯 Utilisation

1. **Nouveau développeur**

   - Commencer par `.cursorrules.md`
   - Configurer l'environnement avec `project-configuration.md`
   - Lire `project-design.md` pour le design
   - Consulter `code-style.md` pour le formatage
   - Étudier `components.md` pour React
   - Revoir `typescript.md` pour le typage

2. **Développement quotidien**

   - Suivre les conventions de `code-style.md`
   - Utiliser les composants selon `components.md`
   - Respecter le design system de `project-design.md`
   - Maintenir le typage strict de `typescript.md`

## 🔄 Mise à jour

- Les règles sont mises à jour régulièrement
- Les changements sont discutés en équipe
- La documentation est maintenue à jour
- Les exemples sont régulièrement revus

## 📞 Support

Pour toute question concernant ces règles :

- Consulter la documentation
- Contacter l'équipe de développement
- Proposer des clarifications si nécessaire
