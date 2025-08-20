// Ce fichier contiendra les exports de tous les variants de components/ui/button
import { cva } from 'class-variance-authority';

const buttonVariantsConfig = {
  base: "inline-flex items-center justify-center gap-fl-xs whitespace-nowrap rounded-md text-fl-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-fl-xs shrink-0 [&_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive",
  variants: {
    variant: {
      default: 'bg-primary text-primary-foreground shadow-xs hover:bg-primary/90',
      primaryOutline: 'border border-primary bg-background shadow-xs hover:bg-primary/90 hover:text-primary-foreground',
      destructive:
        'bg-destructive text-white shadow-xs hover:bg-destructive/90 focus-visible:ring-destructive/20 dark:focus-visible:ring-destructive/40 dark:bg-destructive/60',
      outline:
        'border bg-background shadow-xs hover:bg-accent hover:text-accent-foreground dark:bg-input/30 dark:border-input dark:hover:bg-input/50',
      secondary: 'bg-secondary text-secondary-foreground shadow-xs hover:bg-secondary/80',
      ghost: 'hover:bg-primary/50 hover:text-secondary-foreground dark:hover:bg-primary/50',
      link: 'text-primary underline-offset-4 hover:underline'
    },
    size: {
      default: 'h-fl-base px-fl-base py-fl-sm has-[>svg]:px-fl-base',
      sm: 'h-fl-sm rounded-md gap-1.5 px-fl-sm has-[>svg]:px-fl-sm',
      lg: 'h-fl-lg rounded-md px-fl-lg has-[>svg]:px-fl-lg',
      icon: 'size-9'
    }
  },
  defaultVariants: {
    variant: 'default',
    size: 'default'
  }
} as const;

const buttonVariants = cva(buttonVariantsConfig.base, {
  variants: buttonVariantsConfig.variants,
  defaultVariants: buttonVariantsConfig.defaultVariants
});

export { buttonVariants };
