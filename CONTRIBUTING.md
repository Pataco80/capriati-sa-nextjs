# 🤝 Guide de Contribution - Capriati S.A.

## 📋 Structure du Projet

Ce projet utilise une structure à deux branches principales :

- `main` : Production (privée)
- `develop` : Pré-production (publique)

---

## 🔄 Workflow de Développement

### Environnements

- **Production** : Site principal de l'entreprise Capriati S.A.
- **Pré-production** : Accessible sur un sous-domaine pour tests et validation

### 🌿 Branches

1. **`develop`** (publique)

   - Branche principale de développement
   - Accessible pour aide et contributions externes
   - Déployée sur l'environnement de pré-production
   - Point de départ pour toute nouvelle fonctionnalité

2. **`main`** (privée)

   - Code de production validé
   - Accessible uniquement en interne
   - Mises à jour via merge depuis `develop`
   - Protection contre les push directs

### 📝 Conventions de Nommage

Pour les branches de fonctionnalités :

```bash
feature/nom-de-la-fonctionnalite
fix/description-du-bug
docs/sujet-de-la-documentation
```

### 💬 Messages de Commit

Format :

```bash
type(scope): description

Corps du message si nécessaire
```

Types :

- `feat` : Nouvelle fonctionnalité
- `fix` : Correction de bug
- `docs` : Documentation
- `style` : Formatage
- `refactor` : Refactoring
- `test` : Tests
- `chore` : Maintenance

## 🔍 Processus de Review

1. Créer une branche depuis `develop`
2. Développer la fonctionnalité
3. Soumettre une Pull Request vers `develop`
4. Tests et validation en pré-production
5. Merge vers `main` si validé

---

## 🛠️ Configuration Technique

### Installation

```bash
# Installation des dépendances
pnpm install

# Démarrage du serveur de développement
pnpm dev
```

---

### Commandes de Dépannage

Si vous rencontrez des problèmes lors de l'installation :

```bash
pnpm install:timeout    # Installation avec timeout étendu
pnpm install:registry   # Installation depuis le registre npm officiel
pnpm cache:clean       # Nettoyer le cache pnpm
```

---

## 🎯 Informations complémentaires

### 📦 Dépendances

Les mises à jour de dépendances sont gérées par Dependabot :

- Vérifications mensuelles
- PRs groupées
- Ciblées sur `develop`
- Mises à jour majeures ignorées

### 🆘 Aide et Support

Pour toute question ou problème :

1. Vérifier les issues existantes
2. Créer une nouvelle issue détaillée
3. Fournir un exemple minimal reproductible

### 🔒 Sécurité

- Ne pas commiter de secrets ou clés API
- Utiliser les variables d'environnement
- Respecter les règles de protection des branches

### 📝 Documentation

- Commenter le code en français
- Maintenir la documentation à jour
- Utiliser JSDoc pour les fonctions importantes
- Documenter les changements dans les PRs

### 🤖 Politique sur les Pull Requests automatiques

- Les Pull Requests automatiques générées par des bots (ex : Dependabot, Renovate) ne sont pas acceptées.
- Les mises à jour de dépendances sont gérées manuellement par les mainteneurs.
- Les contributions humaines (PR manuelles, corrections, évolutions) sont les bienvenues !
