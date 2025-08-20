# 📝 Conventions Markdown

Ce document définit les conventions de style pour les fichiers Markdown dans le projet Capriati S.A.

## 📚 Structure Générale

### 1. 🎯 En-tête des Fichiers

```md
# 📝 Titre Principal

Description courte du contenu du fichier.

## 📑 Table des Matières (si > 3 sections)

- [Section 1](#section-1)
- [Section 2](#section-2)
```

### 2. 🔖 Sections et Sous-sections

- Utiliser des émojis thématiques pour les titres
- Maximum 3 niveaux de titres (`###`)
- Espacement : une ligne vide avant chaque titre

```md
## 🔷 Section Principale

### 📌 Sous-section

#### 🔸 Sous-sous-section
```

## 💫 Formatage

### 1. 📋 Blocs de Code

- Toujours spécifier le langage
- Indentation cohérente
- Commentaires explicatifs si nécessaire

````md
\```typescript
// Exemple de code TypeScript
function example(): void {
  console.log('Hello');
}
\```
````

### 2. 🎨 Mise en Forme du Texte

- **Gras** : Pour les termes importants
- _Italique_ : Pour l'emphase
- `Code inline` : Pour les références techniques
- > Citations : Pour les notes importantes

### 3. 📝 Listes

- Listes à puces : Pour les énumérations
- Listes numérotées : Pour les étapes séquentielles
- Maximum 2 niveaux d'imbrication

```md
1. Première étape
   - Sous-point
   - Sous-point
2. Deuxième étape
```

## 🔗 Liens et Références

### 1. 🌐 Liens Internes

- Utiliser des chemins relatifs
- Inclure des ancres pour les sections

```md
[Configuration](../config/README.md#configuration)
```

### 2. 📎 Liens Externes

- Inclure une description du lien
- Grouper les références en fin de section

```md
[Documentation Next.js](https://nextjs.org/docs) - Framework React
```

## 📊 Tableaux et Diagrammes

### 1. 📈 Tableaux

- En-têtes clairs
- Alignement cohérent
- Description au-dessus

```md
| Colonne 1 | Colonne 2 | Colonne 3 |
|:----------|:---------:|----------:|
| Gauche    | Centre    | Droite    |
```

### 2. 🔄 Diagrammes Mermaid

- Inclure une description
- Structure claire
- Légende si nécessaire

````md
\```mermaid
graph TD
    A[Start] --> B[Process]
    B --> C[End]
\```
````

## 📱 Images et Médias

### 1. 🖼️ Images

- Alt text descriptif
- Taille spécifiée si nécessaire
- Groupées logiquement

```md
![Logo Capriati](./assets/logo.png "Logo de Capriati S.A.")
```

### 2. 🎬 Autres Médias

- Description claire
- Lien de secours
- Format approprié

## ✅ Bonnes Pratiques

1. **Cohérence** : Suivre le même style dans tous les fichiers
2. **Clarté** : Privilégier la lisibilité
3. **Concision** : Éviter le texte superflu
4. **Structure** : Organisation logique du contenu
5. **Maintenance** : Faciliter les mises à jour

## 🔍 Validation

- Utiliser un linter Markdown
- Vérifier les liens
- Valider la syntaxe
- Respecter la structure

## 📚 Ressources

- [Guide Markdown](https://www.markdownguide.org/)
- [Spécification CommonMark](https://commonmark.org/)
- [GitHub Markdown](https://docs.github.com/fr/get-started/writing-on-github)
