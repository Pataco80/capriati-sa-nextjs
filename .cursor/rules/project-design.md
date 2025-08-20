# 🎨 Project Design – Capriati S.A.

Ce document décrit le design system, la charte graphique, les polices, le système responsive et les principes UX/UI du site Capriati S.A.

---

## 🎨 Couleurs principales

| Nom        | Couleur | Utilisation principale        |
| ---------- | ------- | ----------------------------- |
| Primaire   | #EE332D | Accent, boutons, liens actifs |
| Secondaire | #F9A542 | Survol, éléments secondaires  |
| Gris foncé | #222222 | Texte principal               |
| Gris clair | #F5F5F5 | Fond, séparateurs             |
| Blanc      | #FFFFFF | Fond, cartes, contrastes      |

- Les couleurs sont définies dans `src/styles/variables/palette.css`.
- Respecter les contrastes pour l’accessibilité (WCAG AA minimum).

---

## 🖋️ Polices et typographie

- **Police principale** : `Inter`, fallback `sans-serif`
- **Police alternative** : `Montserrat` (titres, branding)
- **Import** : via Google Fonts ou `next/font`
- **Échelle typographique** :
  - xs, sm, base, lg, xl, 2xl, 3xl, 4xl, 5xl
  - Utilisation de `clamp()` pour une typographie fluide
- **Line-height** : adapté à chaque taille, minimum 1.4
- **Font-weight** :
  - Titres : 700
  - Sous-titres : 600
  - Texte courant : 400

---

## 📱 Système responsive

- **Mobile First** : breakpoints Tailwind
  - `sm` : 640px
  - `md` : 768px
  - `lg` : 1024px
  - `xl` : 1280px
  - `2xl` : 1536px
- **Grille** :
  - Utilisation de `grid` et `flex` Tailwind
  - Colonnes adaptatives sur desktop, 1 colonne sur mobile
- **Espacements** :
  - Utilisation de l’échelle Tailwind (`p-`, `m-`, `gap-`)
  - Espacements fluides avec `clamp()` pour les paddings/margins principaux

---

## 🧩 Composants UI

- **Base** : Shadcn UI (ne pas modifier les composants originaux)
- **Extensions** : Créer des variantes dans `components/shared/` si besoin
- **Boutons** :
  - Bouton principal (rouge), secondaire (jaune), ghost (gris)
  - Taille : sm, md, lg
  - Icônes Lucide intégrées
- **Cartes** :
  - Fond blanc, ombre légère, coins arrondis
  - Responsive, padding généreux
- **Formulaires** :
  - Champs larges, labels visibles, focus accentué
  - Validation instantanée, messages d’erreur accessibles
- **Navigation** :
  - Menu sticky sur desktop, drawer sur mobile
  - Liens actifs bien visibles

---

## 🖼️ Images & médias

- **Optimisation** : Utiliser `next/image` pour toutes les images
- **Formats** : WebP, AVIF, JPEG (fallback)
- **Lazy loading** : Activé par défaut
- **Galeries** : Grille responsive, lightbox (à venir)
- **Logos/illustrations** : SVG privilégié

---

## ♿ Accessibilité

- **Contrastes** : Respecter WCAG AA
- **Navigation clavier** : Tous les éléments interactifs accessibles
- **Labels** : Champs de formulaire toujours labellisés
- **ARIA** : Attributs ARIA sur les composants complexes
- **Focus visible** : Anneau de focus personnalisé (rouge ou jaune)

---

## ✨ Animations & micro-interactions

- **Framer Motion** pour les animations principales
- **Transitions Tailwind** pour les hover/focus
- **Durée** : 150-300ms, easing `ease-in-out`
- **Exemples** :
  - Fade-in sur les sections
  - Slide sur les menus
  - Hover sur les boutons et cartes

---

## 🧑‍💻 Expérience utilisateur (UX)

- **Navigation claire** : Menu principal toujours accessible
- **CTA visibles** : Boutons d’action bien mis en avant
- **Feedback utilisateur** : Toasts, loaders, messages d’erreur
- **Mobile friendly** : Touch targets larges, navigation simplifiée
- **Pages clés** :
  - Accueil : présentation, CTA, accès rapide aux services
  - Services : catalogue, filtres, détails
  - Réalisations : galerie, avant/après
  - Contact : formulaire simple, carte, horaires

---

## 📚 Références & inspirations

- [Design System Tailwind](https://tailwindcss.com/docs/theme)
- [Shadcn UI](https://ui.shadcn.com/docs/installation)
- [WCAG Contrast Checker](https://webaim.org/resources/contrastchecker/)
- [Framer Motion](https://www.framer.com/motion/)
- [Sanity Studio Customization](https://www.sanity.io/docs/studio-customization)

---

> Pour toute modification du design system, merci de documenter ici et de synchroniser avec le fichier `tailwind.config.ts` et les variables CSS.
