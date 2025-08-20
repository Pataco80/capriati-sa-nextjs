// Ce fichier contiendra les exports de tous les variants de components/ui/alert
import { cva } from 'class-variance-authority';

const alertVariantsConfig = {
  base: "inline-flex items-center justify-center gap-fl-xs whitespace-nowrap rounded-md text-fl-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-fl-xs shrink-0 [&_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive",
  variants: {
    variant: {
      default: 'bg-primary text-primary-foreground shadow-xs hover:bg-primary/90',
      primaryOutline: 'border border-primary bg-background shadow-xs hover:bg-primary/90 hover:text-primary-foreground',
      outline:
        'border bg-background shadow-xs hover:bg-accent hover:text-accent-foreground dark:bg-input/30 dark:border-input dark:hover:bg-input/50',
      secondary: 'bg-secondary text-secondary-foreground shadow-xs hover:bg-secondary/80'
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

const alertVariants = cva(alertVariantsConfig.base, {
  variants: alertVariantsConfig.variants,
  defaultVariants: alertVariantsConfig.defaultVariants
});

export { alertVariants };
