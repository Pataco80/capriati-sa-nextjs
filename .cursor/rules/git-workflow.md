# 🔄 Git Workflow - Capriati S.A.

Ce document détaille les règles et conventions Git pour le projet Capriati S.A.

## 📂 Structure des Branches

### 1. 📊 Branches Principales

```md
main ────────────●─────────●─────── (Production)
                 │         │
develop ─────●───●─────●───●─────── (Développement)
             │         │
feature ──●───●   ●─────●           (Fonctionnalités)
```

- **`main`** : Production stable uniquement

  - Protégée contre les push directs
  - Merge uniquement via Pull Request
  - Tests et CI doivent passer
  - Version tag obligatoire

- **`develop`** : Branche de développement
  - Base pour les nouvelles fonctionnalités
  - Intégration continue active
  - Tests automatisés
  - Pre-release versions

### 2. 🔧 Branches de Travail

- **`feature/*`** : Nouvelles fonctionnalités

  ```bash
  feature/add-auth-system
  feature/update-ui-components
  ```

- **`fix/*`** : Corrections de bugs

  ```bash
  fix/login-validation
  fix/mobile-layout
  ```

- **`docs/*`** : Documentation

  ```bash
  docs/api-reference
  docs/setup-guide
  ```

## 📚 Conventions de Commit

### 1. 📋 Format du Message

```md
type(scope): description courte

Description détaillée si nécessaire
```

### 2. 🏷️ Types de Commit

- **`feat`** : Nouvelle fonctionnalité
- **`fix`** : Correction de bug
- **`docs`** : Documentation
- **`style`** : Formatage, point-virgules manquants, etc.
- **`refactor`** : Refactoring du code
- **`test`** : Ajout ou modification de tests
- **`chore`** : Maintenance, dépendances, etc.
- **`refactor(backup)`** : Commit de référence pour backup avant les changements importants

### 3. 🎯 Scopes

- **`site`** : Application principale

  ```bash
  feat(site): add landing page
  feat(site): implement contact form
  ```

- **`docs`** : Documentation du site

  ```bash
  docs(docs): add parent guide
  docs(docs): update activities section
  ```

- **`ui`** : Composants UI

  ```bash
  feat(ui): create gallery component
  fix(ui): fix navigation menu
  ```

- **`theme`** : Système de thème et styles

  ```bash
  feat(theme): add new color scheme
  fix(theme): improve contrast
  ```

- **`config`** : Configuration du projet

  ```bash
  chore(config): update tsconfig
  feat(config): add env variables
  ```

## 🔄 Workflow de Travail

### 1. 🆕 Nouvelle Fonctionnalité

```bash
# Créer une branche
git checkout develop
git pull origin develop
git checkout -b feature/new-feature

# Développement
git add .
git commit -m "feat(scope): description"

# Mise à jour
git fetch origin develop
git rebase origin/develop

# Pull Request
git push origin feature/new-feature
```

### 2. 🐛 Correction de Bug

```bash
git checkout -b fix/bug-name
git commit -m "fix(scope): description"
```

### 3. 📚 Documentation

```bash
git checkout -b docs/section-name
git commit -m "docs(scope): description"
```

## 4. 💾 Backups de code

```bash
  refactor(backup): [description]

  - [changement 1]
  - [changement 2]
  - [changement 3]
```

## 🛠️ Workflow de Développement

### Outils

- 🔷 TypeScript pour le typage
- 🔧 ESLint pour le linting
- 🎨 Prettier pour le formatage
- 🔒 Husky pour les hooks git

### Scripts

```bash
pnpm dev        # Développement
pnpm build      # Production
pnpm lint       # Linting
pnpm refresh    # Clean + Dev
pnpm rebuild    # Clean + Build
```

## 📦 Gestion des Versions

### 1. 🏷️ Tags et Releases

- Format : `v1.2.3`
- Pre-release : `v1.2.3-beta.1`
- Release notes obligatoires
- Changelog mis à jour

### 2. 📈 Versioning Sémantique

- **MAJOR** : Changements incompatibles
- **MINOR** : Nouvelles fonctionnalités compatibles
- **PATCH** : Corrections de bugs

## 🔒 Sécurité

### 1. 🔑 Secrets

- Jamais de secrets dans les commits
- Utiliser `.env` et `.env.example`
- Secrets stockés dans GitHub Secrets

### 2. 🛡️ Protection des Branches

#### Configuration GitHub

- **`main`** : Production

  - 🔒 Protection contre les push directs
  - 🔍 Pull Request requis
  - 👥 Reviews approuvées requises (1 minimum)
  - ✅ Status checks requis
  - 🏷️ Tags sémantiques obligatoires
  - Configuration dans `.github/workflows/branch-protection.yml`

- **`develop`** : Développement
  - 🔍 Pull Request requis
  - 👥 Reviews approuvées requises (1 minimum)
  - ✅ Status checks requis
  - Documentation dans `.github/README.md`

#### Workflows Automatisés

1. **Validation des Branches**

   ```yaml
   # .github/workflows/branch-protection.yml
   name: Branch Protection Rules
   on:
     push:
       branches: [ main, develop ]
   ```

2. **Règles de Protection**

   - Vérification des commits
   - Validation des messages
   - Tests automatisés
   - Reviews obligatoires

3. **Documentation**
   - Workflows détaillés
   - Exemples de commits
   - Conventions de nommage
   - Processus de review
