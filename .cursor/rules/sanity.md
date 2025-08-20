# 📝 Configuration Sanity

Ce document décrit la configuration et l'utilisation de Sanity dans le projet peinture Capriati S.A.

## 🔧 Configuration de Base

- **Version**: Sanity v3
- **Studio**: Intégré dans Next.js
- **Schéma**: Types TypeScript
- **API**: GROQ et GraphQL

## 🚀 Lancement du Projet

Le projet fonctionne avec deux services parallèles :

1. **Application Next.js**

   ```bash
   pnpm dev    # Lance l'application sur http://localhost:3000
   ```

2. **Studio Sanity**

   ```bash
   pnpm sanity # Lance le studio sur http://localhost:3333
   ```

Les deux services peuvent être lancés simultanément dans des terminaux différents.

## 📁 Structure des Fichiers

```md
📂 src/
├── 📂 sanity/
│   ├── 📂 schemas/ # Schémas de données
│   ├── 📂 lib/ # Utilitaires Sanity
│   ├── 📝 sanity.config.ts # Configuration principale
│   └── 📝 sanity.cli.ts # Configuration CLI
```

## 🏗️ Organisation des Schémas

### 📂 Structure Modulaire

```md
📂 src/sanity/schemaTypes/objects/
├── 📂 fields/           # Champs réutilisables (defineField)
│   ├── 📝 index.ts      # Export centralisé
│   ├── 📝 customComponent.ts
│   ├── 📝 callout.ts
│   ├── 📝 blockquote.ts
│   └── ...
├── 📂 components/       # Objets composants complets (defineType)
│   ├── 📝 index.ts      # Export centralisé
│   ├── 📝 customComponent.ts
│   ├── 📝 callout.ts
│   ├── 📝 blockquote.ts
│   └── ...
├── 📝 index.ts          # Export centralisé des objets
├── 📝 richText.ts       # Utilise les imports
├── 📝 callout.ts        # Objet callout
├── 📝 blockquote.ts     # Objet blockquote
└── 📝 README.md         # Documentation
```

### 🔄 Utilisation

#### Champs réutilisables (`fields/`)

- Contiennent des `defineField` individuels
- Peuvent être importés dans plusieurs schémas
- Idéal pour les champs communs (titre, description, etc.)

#### Composants complets (`components/`)

- Contiennent des `defineType` complets
- Définissent des objets réutilisables
- Peuvent utiliser les champs de `fields/`

### 🎨 Composants Custom Disponibles

#### 💬 Callout

- **Variantes** : info, warning, success, error
- **Champs** : titre, contenu, variante
- **Usage** : Mise en avant d'informations importantes

#### 💭 Blockquote

- **Variantes** : primary, secondary, muted
- **Champs** : citation, auteur, source, variante
- **Usage** : Citations et témoignages

### 💡 Exemple d'utilisation

```ts
// Dans richText.ts
import { customComponentField } from './fields/customComponent'

export default defineType({
  name: 'richText',
  type: 'array',
  of: [
    { type: 'block' },
    { type: 'callout' },
    { type: 'blockquote' },
    {
      type: 'object',
      name: 'customComponent',
      fields: [customComponentField],
    },
  ],
})
```

### ✅ Bonnes pratiques

1. **DRY** : Réutilise les champs communs
2. **Séparation des responsabilités** : Champs vs Composants
3. **Exports centralisés** : Utilise les fichiers `index.ts`
4. **Nommage cohérent** : `*Field` pour les champs, `*Object` pour les composants

## 🚀 Scripts Disponibles

```bash
# Développement
pnpm sanity           # Lance le studio Sanity en mode développement
pnpm sanity:start     # Lance le studio Sanity en mode production

# Déploiement
pnpm sanity:deploy           # Déploie le studio Sanity
pnpm sanity:deploy:graphql   # Déploie le schéma GraphQL
```

## 💾 Schémas de Données

Les schémas sont définis en TypeScript et incluent :

- Pages
- Sections
- Composants réutilisables
- Médias
- Métadonnées

## 🔄 Workflow de Développement

1. Définir les schémas dans `src/sanity/schemas/`
2. Tester dans le studio local avec `pnpm sanity`
3. Valider les types TypeScript
4. Déployer avec `pnpm sanity:deploy`

## 🔐 Configuration des Tokens

```env
NEXT_PUBLIC_SANITY_PROJECT_ID=votre_id
NEXT_PUBLIC_SANITY_DATASET=production
SANITY_API_TOKEN=votre_token
```

## 📡 Requêtes GROQ

Exemple de requête GROQ :

```groq
*[_type == "page" && slug.current == $slug][0] {
  title,
  content,
  "image": mainImage.asset->url
}
```

## 🎨 Personnalisation du Studio

Le studio est personnalisé avec :

- Thème personnalisé
- Plugins spécifiques
- Prévisualisation en direct
- Validation des champs

## 📚 Ressources

- [Documentation Sanity](https://www.sanity.io/docs)
- [Guide GROQ](https://www.sanity.io/docs/groq)
- [Schémas TypeScript](https://www.sanity.io/docs/typescript)
