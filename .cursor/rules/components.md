# 📖 Guideline — Composants UI & Variants (pattern officiel)

Ce document décrit les conventions et bonnes pratiques pour les composants React du site de peinture Capriati S.A.

> Objectif : fournir une base **ownership-first**, stable et maintenable, pour créer/étendre des composants **shadcn/radix** avec **CVA root-driven** + `data-slot`, des **wrappers shared/** et des **utils** cohérents.


## 🗂️ Architecture & Dossiers

```md
📂 components/
├─ 🧩 ui/ # copies locales shadcn (sélection minimaliste)
│  │  ├─ 📝 alert.tsx
│  │  ├─ 📝 button.tsx
│  │  └─ 📝 ...
│  │  ├─ 🎨 variants/     # CVA root-driven
│  │  │  ├─ 📝 button.ts
│  │  │  ├─ 📝 alert.ts
│  │  │  └─ 📝 ...
├─ 🧩 shared/            # Composants shadcn étendus API publique étendue de l’app
│  │  ├─ 📝 Button.tsx
│  │  ├─ 📝 Card.tsx
│  │  ├─ 📝 Input.tsx
│  │  └─ 📝 ...
│  ├─ 📝 TeamCard.tsx    # Composants d'interface de l'app
│  ├─ 📝 ServiceCard.tsx
│  └─ 📝 ...
└─ 🧩 pages/            # Sections de pages (mini-layouts)
│  │  └─ 📂 home/
│  │  │  ├─ Hero.tsx
│  │  │  ├─ 📝 Services.tsx
│  │  │  └─ 📝 ...
│  │  ├─ 📂 about/
│  │  │  ├─ 📝 Valeurs.tsx
│  │  │  ├─ 📝 Historique.tsx
│  │  │  └─ 📝 ...
│  │  └─ 📂 contact/
│  │  │  ├─ 📝 ContactForm.tsx
│  │  │  ├─ 📝 GoogleCard.tsx
│  │  │  └─ 📝 ...
📂 Vendor/ # dump du CLI shadcn (hors build, jamais importé)
├─ 📂 Shadcn/ 
├─ │  ├─ 📂 new-york-v4/ 
│  │  │  ├─ 🎨 ui/     # Composants Shadcn UI originaux
│  │  │  ├─ 📝 alert.tsx
│  │  │  ├─ 📝 button.tsx
│  │  │  └─ 📝 ...
```

- `vendor/shadcn/new-york-v4/ui/` :**source de vérité** pour diff/update →**ne l’importe jamais**.
- `ui/` :**copies** des composants shadcn**strictement nécessaires**.
- `ui/variants/` :**CVA root-driven** (une seule cva par composant).
- `shared/` :**wrappers étendus** (asChild, slots, props enrichies), seule API utilisée par les pages.
- `sandbox/` : pour tester/démonrer →**supprimer avant prod**.

> **⚠️ Attention**
> Pour les composants complexes, il est possible que **CVA** soit remplacé par **TW** (Tailwind-Variants).

---

## 🎯 Composants UI

L'extension du composant, reçois le composant ui de `components/ui` et les variants associés en provenance de `ui/variants/`.
❌ pas de tableaux`.join(' ')`, ❌ pas de`"a" + "b"`.

### 📏 Conventions de nommage

1. **Fichiers**

   - PascalCase pour les composants
   - camelCase pour les utilitaires
   - kebab-case pour les styles
2. **Composants**

   - PascalCase pour les noms
   - Préfixe avec le domaine (ex: ServiceCard, TeamProfile)
   - Suffixe avec le type (ex: Section, Form, List)

---

### ⚙️ Pattern Variants — CVA root-driven (officiel)

- **Une seule `cva` appliquée au Root** du composant.
- Les sous-éléments (trigger, icon, content…) sont stylés via**`[data-slot=...]`**.
- **Variants = contexte/couleur** (ex.:`default`,`primaryOutline`,`secondary`,`outline`).
- **Pas de tailles/spacing imposés** → laissé au développeur (ou géré par un autre niveau).
- **Format** :**objet + template literals**.

```ts
// 🙂 Bon (CVA root-driven)
// src/components/ui/variants/accordion.ts
import { cva, type VariantProps } from "class-variance-authority"

export const accordion = cva(
  `
  group/acc

  [&_[data-slot=accordion-trigger]]:flex
  [&_[data-slot=accordion-trigger]]:w-full
  ...

  [&_[data-slot=accordion-icon]]:pointer-events-none
  [&_[data-slot=accordion-icon]]:transition-transform
  ...

  [&_[data-slot=accordion-content]]:overflow-hidden
  `,
  {
    variants: {
      variant: {
        default: `
          [&_[data-slot=accordion-trigger]]:bg-primary
          [&_[data-slot=accordion-trigger]]:text-primary-foreground
          ...
        `,
        primaryOutline: `
          [&_[data-slot=accordion-trigger]]:bg-transparent
          [&_[data-slot=accordion-trigger]]:border
          ...
        `,
        secondary: `
          [&_[data-slot=accordion-trigger]]:bg-secondary
          [&_[data-slot=accordion-trigger]]:text-secondary-foreground
          ...
        `,
        outline: `
          [&_[data-slot=accordion-trigger]]:border
          [&_[data-slot=accordion-trigger]]:bg-background
          ...
        `,
      },
    },
    defaultVariants: { variant: "default" },
  }
)

export type AccordionVariants = VariantProps<typeof accordion>


// 😡 Mauvais
// mélange de tableaux + .join et concat chainées → illisible et inutile
default:
  ["bg-primary","text-primary-foreground"].join(" ") +
  " hover:bg-primary/90",
```

---

### 🧱 Wrappers Shared — API publique

- **Importer depuis `components/ui/*`** (pas Radix directement).
- Importer les composants ui de Shadcn en les préfixant de`UI` ex:`import {Accordion as UIAccordion,...} from "@/components/ui/accordion"`.
- **Appliquer les variants du root** (`className={accordion({ variant })}`).
- **Poser les `data-slot`** sur les sous-éléments (Trigger/Icon/Content).
- **`asChild`** là où nécessaire (Header sémantique, éléments polymorphes).
- **`.displayName`** sur tous les`forwardRef` (DX/DevTools).

```tsx

// 🙂 Accordion (extrait `shared/Accordion.tsx`)

"use client"
import * as React from "react"
import * as AccordionPrimitive from "@radix-ui/react-accordion"
import { ChevronDown } from "lucide-react"
import { cn } from "@/lib/utils"

import {
  Accordion as UIAccordion,
  AccordionItem as UIAccordionItem,
  AccordionTrigger as UIAccordionTrigger,
  AccordionContent as UIAccordionContent,
} from "@/components/ui/accordion"

import { accordion, type AccordionVariants } from "@/components/ui/variants/accordion"

export type AccordionProps = React.ComponentProps<typeof UIAccordion> &
  Partial<AccordionVariants>

export const Accordion = React.forwardRef<
  React.ElementRef<typeof AccordionPrimitive.Root>,
  AccordionProps
>(({ className, variant, ...props }, ref) => (
  <UIAccordion
    ref={ref}
    data-slot="accordion"
    className={cn(accordion({ variant }), className)}
    {...props}
  />
))
Accordion.displayName = "Accordion"
```

---

### 🧰 Utils partagés

> Importés par des composants **client** → marqués `'use client'`.

- **`IconSlot`** : slot d’icône décorative par défaut (a11y). ⚠️**Aucun style** interne (taille/couleur gérées par le parent via`data-slot`).
- **`VisuallyHidden`** : texte pour lecteurs d’écran (souvent importé côté client → marquer client).
- **`ClientOnly`** : rendu après mount (hooks).
- **`ConditionalWrapper`** : wrapper conditionnel simple.

---

## ⚠️ Rappel Next.js — Client/Server

- Un composant**client** ne peut importer que des composants**client**.
- Comme nos wrappers`shared/*` (Button, Accordion…) sont**client**, les utils qu’ils importent (ex.`IconSlot`) doivent être**client**.
- Coût bundle**négligeable** pour ces petits utilitaires.

```tsx
// 🙂 Bon

// IconSlot.tsx → 'use client' (importé par Button/Accordion)
'use client'
export function IconSlot(...) { ... }

// 😡 Mauvais
// IconSlot sans 'use client', importé dans un composant client → erreur Next
export function IconSlot(...) { ... }
```

---

### 🧩 Composants de page

```tsx
// 🙂 Bon
type WorksSectionProps = {
 titre: string
 description: string
 works_list: works[]
}

export function WorksSection({ name, description, works }: WorksSectionProps) {
 return (
  <section className="py-8">
   <h2 className="text-2xl font-bold">{name}</h2>
   <p className="mt-2">{description}</p>
   <div className="mt-6 grid gap-4">
    {works_list.map(work => (
     <WorkItem key={work.id} {...work} />
    ))}
   </div>
  </section>
 )
}

// 😡 Mauvais
export function WorksSection({ name, description, works }) {
 return (
  <div>
   <h2>{name}</h2>
   <p>{description}</p>
   {works.map(w => <WorkItem {...w} />)}
  </div>
 )
}
```

---

## 🔷 Types et Props

### 📦 Types et gestion de props

```tsx
// 🙂 Bon
type GalleryProps = {
  src: string
  alt: string
  width: number
  // liste des props de gallerie
}
type ServiceProps = {
 name: string
 description: string
 gallery: GalleryProps[]
}

export function Service({ name, description, gallery }:ServiceProps) {
 // ...
}

// 😡 Mauvais
export function Service({ name, description, gallery }) {
 // ...
}
```

### 🎯 Gestion des attributs HTML

```tsx
// 🙂 Bon
import { HtmlProps } from '@/types/html';

type WorkItemProps = {
  name: string;
  htmlProps: HtmlProps;
};

export function WorkItem({ name, htmlProps }: CardProps) {
  return (
    <div
      className={cn('card', htmlProps.className)}
      {...htmlProps.htmlAttributes}
      {...htmlProps.dataAttributes}>
      <h2>{title}</h2>
    </div>
  );
}

// 😡 Mauvais
type BadCardProps = {
  title: string;
  className?: string;
  onClick?: () => void;
  onMouseEnter?: () => void;
  onMouseLeave?: () => void;
  style?: React.CSSProperties;
  id?: string;
  role?: string;
  'data-testid'?: string;
  // ... et tous les autres attributs HTML
};
```

> Pour plus de détails sur la gestion des types HTML et data-attributes, voir [🔷 Types et Interfaces &gt; Attributs HTML et Data](../typescript.md#-attributs-html-et-data)

### 🎯 Props par défaut

```tsx
// 🙂 Bon
type TeamProfileProps = {
 name: string
 category: string[]
 experiences?: string[]
}

export function TeamProfile({ name, category, experiences = [] }: TeamProfileProps) {
 return (
  <div>
   <h3>{name}</h3>
   <p>{category} ans</p>
   {activites.length > 0 && (
    <ul>
     {experiences.map(experience => (
      <li key={experiences}>{experiences}</li>
     ))}
    </ul>
   )}
  </div>
 )
}

// 😡 Mauvais
export function TeamProfile({ name, category, experiences = [] }: TeamProfileProps) {
 return (
  <div>
   <h3>{name}</h3>
   <p>{category}</p>
   <ul>
    {experiences.map(e => <li>{...e}</li>)}
   </ul>
  </div>
 )
}
```

## ⚛️ Server Components

### 🎯 Utilisation

```tsx
// 🙂 Bon
export async function ServicesList() {
 const services = await getServicesData()
 return (
  <div className="grid gap-4">
   {services.map(service => (
    <ServiceCard key={service.id} {...service} />
   ))}
  </div>
 )
}

// 😡 Mauvais
'use client'
export function ServicesList() {
 const [services, setServices] = useState([])
 useEffect(() => {
  fetchServices().then(setServices)
 }, [])
 return (
  <div>
   {services.map(s => <ServiceCard {...s} />)}
  </div>
 )
}
```

## 🎨 Styles et animations

### 🎨 Tailwind

```tsx
// 🙂 Bon
type CardProps = {
 titre: string
 children: React.ReactNode
}

export function Card({ titre, children }: CardProps) {
 return (
  <div className="rounded-lg border bg-card p-6 shadow-sm">
   <h3 className="text-lg font-semibold">{titre}</h3>
   <div className="mt-4">{children}</div>
  </div>
 )
}

// 😡 Mauvais
export function Card({ titre, children }) {
 return (
  <div className="card">
   <h3>{titre}</h3>
   <div>{children}</div>
  </div>
 )
}
```

### 🎭 Animations

```tsx
// 🙂 Bon
type AnimatedCardProps = {
 children: React.ReactNode
}

export function AnimatedCard({ children }: AnimatedCardProps) {
 return (
  <motion.div
   initial={{ opacity: 0, y: 20 }}
   animate={{ opacity: 1, y: 0 }}
   transition={{ duration: 0.3 }}
  >
   {children}
  </motion.div>
 )
}

// 😡 Mauvais
export function AnimatedCard({ children }) {
 return (
  <div className="animate-fade-in">
   {children}
  </div>
 )
}
```

## 🔑 Bonnes pratiques

1. **Performance**

   - Éviter les re-rendus inutiles
   - Optimiser les images avec`next/image`
   - Utiliser`use client` uniquement si nécessaire

   > **⚠️ Attention petit rappel:**
   > Les composants client n'acceptent que l'import de composants `use client`, sinon une erreur s'affiche lors de la compilation.
   >
   > Certains composants sont déjà en `use client` afin d'éviter tout incident lors des imports. Ex: composant `IconSlot` gérant les icônes svg pouvant être à la fois dans un composant serveur ou client.
   >Coût bundle**négligeable** pour ces petits utilitaires.

2. **Accessibilité**

   - Utiliser des balises sémantiques
   - Ajouter des attributs ARIA et autres attributs
   - Assurer la navigation au clavier
3. **Maintenance**

   - Un composant par fichier
   - Types explicites
   - Documentation claire
   - Tests unitaires (à voir plus tard)
