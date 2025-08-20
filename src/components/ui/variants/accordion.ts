import { type VariantProps, cva } from 'class-variance-authority';

/**
 * Variants root‑driven pour Accordion.
 * On applique UNIQUEMENT la couleur/contexte sur le Trigger (et l’icône)
 * via des sélecteurs [data-slot]. Aucune taille/spacing ici.
 *
 * ⚙️ Pattern officiel CVA (objet + template literals), sans concat +.
 */
export const accordion = cva(
  `
  group/acc

  /* Trigger (structure générique) */
  [&_[data-slot=accordion-trigger]]:flex
  [&_[data-slot=accordion-trigger]]:w-full
  [&_[data-slot=accordion-trigger]]:items-center
  [&_[data-slot=accordion-trigger]]:justify-between
  [&_[data-slot=accordion-trigger]]:text-left
  [&_[data-slot=accordion-trigger]]:font-medium
  [&_[data-slot=accordion-trigger]]:outline-none
  [&_[data-slot=accordion-trigger]]:transition-colors
  [&_[data-slot=accordion-trigger]]:disabled:pointer-events-none
  [&_[data-slot=accordion-trigger]]:disabled:opacity-50
  [&_[data-slot=accordion-trigger]]:focus-visible:ring-[3px]
  [&_[data-slot=accordion-trigger]]:focus-visible:ring-ring/50
  [&_[data-slot=accordion-trigger]]:focus-visible:border-ring

  /* Icône (base) */
  [&_[data-slot=accordion-icon]]:pointer-events-none
  [&_[data-slot=accordion-icon]]:shrink-0
  [&_[data-slot=accordion-icon]]:translate-y-0.5
  [&_[data-slot=accordion-icon]]:transition-transform
  [&_[data-slot=accordion-icon]]:duration-200

  /* Rotation de l’icône quand l’item est ouvert */
  [&_[data-slot=accordion-trigger][data-state=open]>[data-slot=accordion-icon]]:rotate-180

  /* Content (base – pas de couleur ici volontairement) */
  [&_[data-slot=accordion-content]]:overflow-hidden
  `,
  {
    variants: {
      /**
       * Contexte visuel (couleurs seulement)
       * - default : plein primaire (équiv. “primary”)
       * - primaryOutline : contour primaire (hover → plein)
       * - secondary : plein secondaire
       * - outline : simple contour neutre
       */
      variant: {
        default: `
          [&_[data-slot=accordion-trigger]]:bg-primary
          [&_[data-slot=accordion-trigger]]:text-primary-foreground
          [&_[data-slot=accordion-trigger]]:hover:bg-primary/90
        `,
        primaryOutline: `
          [&_[data-slot=accordion-trigger]]:bg-transparent
          [&_[data-slot=accordion-trigger]]:border
          [&_[data-slot=accordion-trigger]]:border-primary
          [&_[data-slot=accordion-trigger]]:text-primary
          [&_[data-slot=accordion-trigger]]:hover:bg-primary
          [&_[data-slot=accordion-trigger]]:hover:text-primary-foreground
        `,
        secondary: `
          [&_[data-slot=accordion-trigger]]:bg-secondary
          [&_[data-slot=accordion-trigger]]:text-secondary-foreground
          [&_[data-slot=accordion-trigger]]:hover:bg-secondary/80
        `,
        outline: `
          [&_[data-slot=accordion-trigger]]:border
          [&_[data-slot=accordion-trigger]]:bg-background
          [&_[data-slot=accordion-trigger]]:text-foreground
          [&_[data-slot=accordion-trigger]]:hover:bg-accent
          [&_[data-slot=accordion-trigger]]:hover:text-accent-foreground
        `
      }
    },
    defaultVariants: { variant: 'default' }
  }
);

export type AccordionVariants = VariantProps<typeof accordion>;
