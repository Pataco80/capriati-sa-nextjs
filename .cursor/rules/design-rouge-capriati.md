# 🎨 Design System – Gestion du rouge pour Capriati SA

Ce fichier synthétise les recommandations pour concevoir une interface élégante et accessible malgré une palette restreinte (rouge + blanc) pour Capriati SA.

---

## ⚠️ Problématiques du rouge en design web

Le rouge est une couleur forte, émotionnelle, mais difficile à utiliser en grande quantité :

- Faible contraste sur fond blanc
- Fatigue visuelle rapide
- Sensibilité à l’accessibilité WCAG (notamment AA/AAA)
- Difficile à décliner pour les hiérarchies visuelles

---

## ✅ Bonnes pratiques recommandées

### 🎯 1. Créer une palette complète autour du rouge

> Inspiré de la structure `palette.css`

Décliner le rouge principal (`--primary`) en une gamme cohérente :

```css
--red-1:    oklch(0.994 0.018 25);
--red-2:    oklch(0.981 0.024 25);
--red-3:    oklch(0.96  0.037 25);
--red-5:    oklch(0.91  0.07  25);
--red-7:    oklch(0.78  0.14  25);
--red-9:    oklch(0.64  0.21  25);  /* Couleur marque */
--red-11:   oklch(0.45  0.17  25);  /* Texte sur fond clair */
--red-contrast: #fff;
```

---

### 🎯 2. Équilibrer avec des couleurs neutres froides

Utiliser des gris ou bleus froids pour structurer l’interface :

```css
--neutral-1: #f8f9fb;       /* Fond clair doux */
--neutral-9: #1e1e1e;       /* Texte fort */
--neutral-accent: #c1d3df;  /* Accent doux et froid */
```

---

### 🎯 3. Ne jamais utiliser du rouge sur fond blanc pour du texte

Utiliser le rouge :
- **En fond**, avec du texte blanc
- **En petites touches**, pour des icônes ou boutons
- **Jamais pour les textes longs ou liens** sur blanc

---

### 🎯 4. Ajouter une couleur secondaire subtile (accent)

Propositions :
- Beige doux : `#d6ccc2`
- Gris bleuté : `#c1d3df`
- Gris chaud : `#e6e2dd`

---

### 🎯 5. Utiliser des visuels pour compenser la sobriété colorielle

- Textures de peinture, photos de chantiers, palettes colorées
- Aplats discrets en arrière-plan
- Images floutées ou estompées pour éviter la saturation

---

## 🧩 Intégration dans `shadcn.css` (extrait recommandé)

```css
:root {
  --primary: oklch(0.64 0.21 25); /* Rouge principal */
  --primary-foreground: #fff;

  --secondary: #c1d3df;
  --secondary-foreground: #1e1e1e;

  --muted: #f8f9fb;
  --muted-foreground: #333;

  --accent: #d6ccc2;
  --accent-foreground: #1e1e1e;

  --background: #ffffff;
  --foreground: #1e1e1e;

  --border: #e2e8f0;
  --input: #f1f5f9;
}
```

---

## 🦮 Accessibilité & contraste WCAG

| Élément          | Couleur fond   | Couleur texte | Ratio | ✅ |
|------------------|----------------|----------------|--------|----|
| Bouton rouge     | `#e53935`      | `#ffffff`      | 5.98:1 | ✅  |
| Texte rouge clair| `#e53935`      | `#ffffff`      | ❌     | ❌ |
| Texte gris foncé | `#ffffff`      | `#1e1e1e`      | 15.1:1| ✅  |

---

## 📁 Organisation recommandée

- `palette.css` : teintes détaillées, en `--red-x`, `--neutral-x`, etc.
- `shadcn.css` : assignation sémantique `--primary`, `--muted`, `--foreground`, etc.

---

## 📌 Conclusion

Même avec une charte minimaliste, tu peux créer une UI cohérente, élégante et accessible :

- En déclinant la couleur principale
- En structurant l’interface avec des neutres bien choisis
- En utilisant le rouge avec parcimonie pour les actions
- En exploitant les visuels comme richesse visuelle principale
