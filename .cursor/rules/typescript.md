# 🔷 TypeScript

Ce document décrit les conventions et bonnes pratiques TypeScript pour le site de peinture Capriati S.A.

## 🔷 Types et Interfaces

### 🎯 Définition des types

```tsx
// 🙂 Bon

type ServicesProps = {
 id: string
 name: string
 description: string
}

// 😡 Mauvais
interface ServicesProps {
 id: any
 name: any
 description: any
}
```

### 📦 Types utilitaires

```tsx
// 🙂 Bon
type TeamProfile = {
 id: string
 nom: string
 age: number
}

type EnfantInscrit = EnfantBase & {
 dateInscription: Date
 activites: string[]
}

type EnfantEnAttente = EnfantBase & {
 dateDemande: Date
 priorite: number
}

// 😡 Mauvais
type EnfantInscrit = {
 id: string
 nom: string
 age: number
 dateInscription: Date
 activites: string[]
}
```

## 🔧 Fonctions et Méthodes

### 🎯 Types de retour

```tsx
// 🙂 Bon
async function getTeamProfileData(id: string): Promise<TeamProfile> {
 const teamProfile = await sanityClient.request<TeamProfile>(query)
 return teamProfile
}

// 😡 Mauvais
async function getTeamProfileData(id) {
 return await sanityClient.request(query)
}
```

### 📏 Paramètres

```tsx
// 🙂 Bon
function updateTeamProfile(
 id: string,
 data: Partial<TeamProfile>
): Promise<TeamProfile> {
 // ...
}

// 😡 Mauvais
function updateTeamProfile(id, data) {
 // ...
}
```

## 🔧 Types génériques

### 🎯 Utilisation

```tsx
// 🙂 Bon
type ApiResponse<T> = {
 data: T
 error?: string
 status: number
}

async function fetchData<T>(
 endpoint: string
): Promise<ApiResponse<T>> {
 // ...
}

// 😡 Mauvais
async function fetchData(endpoint) {
 // ...
}
```

### 📦 Contraintes

```tsx
// 🙂 Bon
type WithId<T> = T & {
 id: string
}

function addId<T extends object>(
 item: T
): WithId<T> {
 return { ...item, id: generateId() }
}

// 😡 Mauvais
function addId(item) {
 return { ...item, id: generateId() }
}
```

## 🧩 React et TypeScript

### 🎯 Props

```tsx
// 🙂 Bon
type CardProps = {
 name: string
 description?: string
 children: React.ReactNode
 onClick?: () => void
}

export function Card(props: CardProps) {
 // ...
}

// 😡 Mauvais
export function Card({ name, description, children, onClick }) {
 // ...
}
```

### 🎣 Hooks

```tsx
// 🙂 Bon
function useGarderie(id: string) {
 const [garderie, setGarderie] = useState<Garderie | null>(null)
 const [error, setError] = useState<Error | null>(null)
 // ...
}

// 😡 Mauvais
function useGarderie(id) {
 const [garderie, setGarderie] = useState(null)
 const [error, setError] = useState(null)
 // ...
}
```

## 🔷 Enums et Unions

### 🎯 Enums

```tsx
// 🙂 Bon
enum TypeActivite {
 SPORT = 'SPORT',
 MUSIQUE = 'MUSIQUE',
 ART = 'ART'
}

// 😡 Mauvais
const TypeActivite = {
 SPORT: 'SPORT',
 MUSIQUE: 'MUSIQUE',
 ART: 'ART'
}
```

### 📦 Unions

```tsx
// 🙂 Bon
type StatutInscription = 'EN_ATTENTE' | 'ACCEPTE' | 'REFUSE'

type Enfant = {
 id: string
 nom: string
 statut: StatutInscription
}

// 😡 Mauvais
type Enfant = {
 id: string
 nom: string
 statut: string
}
```

## 🔷 Attributs HTML et Data

### 🎯 Types de base

```tsx
// 🙂 Bon
import { HTMLAttributes } from 'react'

export type DataAttributes = {
  'data-testid'?: string
  'data-role'?: string
  'data-state'?: 'open' | 'closed'
  'data-loading'?: boolean
  'data-error'?: boolean
  'data-success'?: boolean
}

export type HtmlProps = {
  className?: string
  htmlAttributes?: HTMLAttributes<HTMLElement>
  dataAttributes?: DataAttributes
}

// Types spécifiques pour les cas où on a besoin de précision
export type DivProps = HtmlProps & { htmlAttributes?: HTMLAttributes<HTMLDivElement> }
export type ButtonProps = HtmlProps & { htmlAttributes?: HTMLAttributes<HTMLButtonElement> }
export type InputProps = HtmlProps & { htmlAttributes?: HTMLAttributes<HTMLInputElement> }
```

### 📦 Utilisation dans les composants

```tsx
// 🙂 Bon
import { HtmlProps } from '@/types/html'

type CardProps = {
  title: string
  htmlProps: HtmlProps
}

export function Card({ title, htmlProps }: CardProps) {
  return (
    <div
      className={cn("card", htmlProps.className)}
      {...htmlProps.htmlAttributes}
      {...htmlProps.dataAttributes}
    >
      <h2>{title}</h2>
    </div>
  )
}

// Pour les cas spécifiques
import { ButtonProps } from '@/types/html'

type ButtonCardProps = {
  title: string
} & ButtonProps

export function ButtonCard({ title, ...props }: ButtonCardProps) {
  return (
    <button
      className={cn("card", props.className)}
      {...props.htmlAttributes}
      {...props.dataAttributes}
    >
      {title}
    </button>
  )
}

// 😡 Mauvais
type BadCardProps = {
  title: string
  className?: string
  onClick?: () => void
  onMouseEnter?: () => void
  onMouseLeave?: () => void
  style?: React.CSSProperties
  id?: string
  role?: string
  'data-testid'?: string
  // ... et tous les autres attributs HTML
}
```

### 📝 Bonnes pratiques

1. **Organisation**

   - Centraliser les types HTML dans un fichier dédié
   - Utiliser `HtmlProps` comme type de base
   - Utiliser les types spécifiques uniquement quand nécessaire

2. **Réutilisabilité**

   - Éviter la duplication des attributs HTML
   - Utiliser des types utilitaires pour les cas communs
   - Maintenir une liste cohérente de data-attributes

3. **Maintenance**

   - Garder les types HTML à jour avec les standards
   - Documenter les data-attributes spécifiques au projet
   - Utiliser des noms cohérents pour les data-attributes

4. **Types stricts**

   - Activer `strict: true` dans `tsconfig.json`
   - Éviter `any` et `unknown`
   - Utiliser des types explicites

5. **Organisation**

   - Un type par fichier
   - Regrouper les types liés
   - Utiliser des types utilitaires

6. **Documentation**
   - JSDoc pour les types complexes
   - Exemples d'utilisation
   - Description des contraintes
