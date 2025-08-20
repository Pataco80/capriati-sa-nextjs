# 🔧 Style et structure du code

Ce document décrit les conventions de style et de structure du code pour le développement du site de peinture Capriati S.A.

## 📝 Conventions d'emojis et d'indentation

### 🎯 Emojis dans le code et documentation

| Type          | Emoji | Utilisation              |
| ------------- | ----- | ------------------------ |
| Fonction      | 🔧    | Fonctions et méthodes    |
| Variable      | 📦    | Variables et constantes  |
| Type          | 🔷    | Types et interfaces      |
| Classe        | 🏗️    | Classes et objets        |
| Hook          | 🎣    | Hooks React              |
| Composant     | 🧩    | Composants React         |
| Styles CSS    | 🎨    | Fichiers de styles css   |
| Tools         | 🧰    | Outils (dossier tools)   |
| Tools files   | 🛠️    | Outils (fichiers)        |
| Utilitaire    | 🔧    | Fonctions utilitaires    |
| Test          | ✅    | Tests et assertions      |
| Commentaire   | 💬    | Commentaires de code     |
| Documentation | 📚    | Documentations du projet |
| Documents     | 📝    | Fichiers, pages, layouts |
| Code          | 🙂    | Bon                      |
| Code          | 😑    | Usage minimal            |
| Code          | 😡    | Mauvais                  |

### 📏 Indentation et espacement

1. **Indentation**

   - Utiliser des tabulations (pas d'espaces)
   - 1 niveau d'indentation = 1 tabulation
   - Aligner les paramètres de fonction sur la parenthèse ouvrante

2. **Espacement**

   - 1 ligne vide entre les fonctions
   - 2 lignes vides entre les classes
   - Pas d'espace avant les parenthèses des conditions
   - Espace après les virgules dans les paramètres

Exemple d'indentation correcte :

```tsx
export function ServiceCard(
 props: {
  nom: string;
  age: number;
  onInscription: () => void;
 }
) {
 const [inscrit, setInscrit] = useState(false);

 return (
  <div className="card">
   <h1>{props.nom}</h1>
   <button onClick={props.onInscription}>
    Inscrire ({inscrit ? 'Oui' : 'Non'})
   </button>
  </div>
 );
}
```

## 📚 Principes généraux

- Écrire du code TypeScript concis et technique
- Privilégier les composants serveur Next.js
- Utiliser des noms de variables descriptifs en français
- Éviter la duplication de code

## 📂 Structure des fichiers

1. **Composants**

```md
📂 components/
├── 📂 ui/                # Composants Shadcn UI
├── 📂 shared/            # Composants réutilisables
└── 📂 pages/             # Composants spécifiques aux pages
```

2. **Pages**

```md
├── 📂 app/ # Pages de l'application
│   ├── 📝 layout.tsx # Layout principal
│   ├── 📝 page.tsx # Page d'accueil
│   ├── 📂 about/ # Routing de page (A propos)
│   │   │   └── 📝 page.tsx # Simple page
│   └── 📂 services # Routing de pages dynamique (services)
│   │   ├── 📂 [slug] # slug pour page dynamique
│   │   │   ├── 📝 layout.tsx # Layout de page dynamique
│   │   │   └── 📝 page.tsx # Page dynamique selectionné
│   └── 📝 globals.css # CSS principal
```

3. **Types**

```md
📂 types/
 ├── 📝 services.ts        # Types liés aux services
 ├── 📝 team.ts          # Types liés à l'équipe
 └── 📝 contact.ts         # Types liés aux contacts
```

## 📝 Syntaxe et formatage

1. **Conditions**

```tsx
 // 🙂 Bon
 if (isHomeCard) return <ServiceCard />

// 😡 Mauvais
if (isHomeCard) {
return <ServiceCard />
}
```

2. **Composants**

```tsx
// 🙂 Bon
type TeamProfileProps = {
   name: string;
   job: string;
   experiences: string[];
}

export function TeamProfile({name, job, experiences}:TeamProfileProps) {
 return <div>{props.name}</div>
}

// 😡 Mauvais
export default function TeamProfile({ name:string, job:string, experiences = [] }) {
 return <div>{name}</div>
}
```

## ⚡ Server Components

1. **Pages**

```tsx
export default async function Page() {
 const service = await getServicesData()
 return (
  <div>
   <h1>{serviceName}</h1>
   <ServiceList service={service.name} />
  </div>
 )
}
```

2. **Layouts**

```tsx
export default async function Layout({
 children
}: {
 children: React.ReactNode
}) {
 const menu = await getMenuData()
 return (
  <div>
   <Navigation menu={menu} />
   {children}
  </div>
 )
}
```

## 🔑 Conventions clés

1. **Performance**

   - Utiliser`use client` uniquement si nécessaire
   - Privilégier les composants serveur
   - Optimiser les images avec`next/image`

2. **Accessibilité**

   - Utiliser des balises sémantiques
   - Ajouter des attributs ARIA et autres pour maximiser l'accessibilité
   - Assurer la navigation au clavier

## 🎨 Styles

1. **Tailwind**

```tsx
// 🙂 Bon
<div className="flex items-center justify-between p-4">

// 😡 Mauvais
<div className="container">
```

2. **Animations**

```tsx
// 🙂 Bon
<motion.div
 initial={{ opacity: 0 }}
 animate={{ opacity: 1 }}
 transition={{ duration: 0.3 }}
>
```

## 📦 Gestion des données

1. **Sanity**

```tsx
// 🙂 Bon
const service = await sanityClient.request<ServiceData>(query)

// 😡 Mauvais
const service = await fetch('/api/service')
```

2. **Types**

```tsx
// 🙂 Bon
type ServiceDataProps = {
 name: string
 description: string
 works: {
   work_item: string
 }
}

// 😡 Mauvais
export interface ServiceDataProps {
name: string
 description: string
 works: {
   item: string
 }
}
```
