/**
 * Alert component
 *
 * This component is a wrapper around the Shadcn Alert component from the @/components/ui/alert package.
 * It adds some custom variants and sizes to the ShadAlert component.
 *
 * le système de classes fluides comme par exemple text-fl-sm est défini dans le fichier @/styles/spacing.css en tant que classe utilitaire, et le fichier spacing.css est importé dans le fichier globals.css. pour rendre les classes fluides disponibles dans toute l'application.
 *
 * @see https://ui.shadcn.com/docs/components/alert
 */
import * as React from 'react';

import {
  AlertDescription,
  AlertTitle,
  Alert as ShadcnAlert,
  alertVariantsConfig,
} from '@/components/ui/alert';
import { cn } from '@/lib/utils';

import { type VariantProps, cva } from 'class-variance-authority';

type AlertVariantProps = VariantProps<typeof alertVariants>;

const alertVariants = cva(
  cn(
    alertVariantsConfig.base,
    'text-fl-base grid has-[>svg]:grid-cols-[calc(var(--spacing)*4)_1fr] grid-cols-[0_1fr] has-[>svg]:gap-x-fl-base gap-y-fl-sm'
  ),
  {
    variants: {
      variant: {
        ...alertVariantsConfig.variants.variant,
        info: 'bg-info text-info-foreground border-info-border *:data-[slot=alert-description]:text-info-foreground/90',
        success:
          'bg-success text-success-foreground border-success-border *:data-[slot=alert-description]:text-success-foreground/90',
        warning:
          'bg-warning text-warning-foreground border-warning-border *:data-[slot=alert-description]:text-warning-foreground/90',
        error:
          'bg-destructive text-destructive-foreground border-destructive-border *:data-[slot=alert-description]:text-destructive-foreground/90',
      },
      surface: {
        solid: '',
        soft: '',
        outlined: '',
      },
      size: {
        xs: 'p-fl-xs',
        sm: 'p-fl-sm',
        base: 'p-fl-base',
        lg: 'p-fl-lg',
      },
    },
    defaultVariants: {
      ...alertVariantsConfig.defaultVariants,
      surface: 'solid',
      size: 'base',
    },
    compoundVariants: [
      {
        variant: 'info',
        surface: 'soft',
        class:
          'bg-info/30 text-info border border-info-border *:data-[slot=alert-description]:text-info/90',
      },
      {
        variant: 'success',
        surface: 'soft',
        class:
          'bg-success/30 text-success border border-success-border *:data-[slot=alert-description]:text-success/90',
      },
      {
        variant: 'warning',
        surface: 'soft',
        class:
          'bg-warning/30 text-warning border border-warning-border *:data-[slot=alert-description]:text-warning/90',
      },
      {
        variant: 'error',
        surface: 'soft',
        class:
          'bg-destructive/30 text-destructive border border-destructive-border *:data-[slot=alert-description]:text-destructive/90',
      },
      {
        variant: 'info',
        surface: 'outlined',
        class:
          'bg-card text-info border-2 border-info-border *:data-[slot=alert-description]:text-info/90',
      },
      {
        variant: 'success',
        surface: 'outlined',
        class:
          'bg-card text-success border-2 border-success-border *:data-[slot=alert-description]:text-success/90',
      },
      {
        variant: 'warning',
        surface: 'outlined',
        class:
          'bg-card text-warning border-2 border-warning-border *:data-[slot=alert-description]:text-warning/90',
      },
      {
        variant: 'error',
        surface: 'outlined',
        class:
          'bg-card text-destructive border-2 border-destructive-border *:data-[slot=alert-description]:text-destructive/90',
      },
    ],
  }
);

type AlertProps = React.HTMLAttributes<HTMLDivElement> & AlertVariantProps;

const Alert = React.forwardRef<HTMLDivElement, AlertProps>(
  ({ className, variant, surface, size, ...props }, ref) => {
    return (
      <ShadcnAlert
        className={cn(alertVariants({ variant, surface, size }), className)}
        ref={ref}
        {...props}
      />
    );
  }
);

export { Alert, AlertDescription, AlertTitle, alertVariantsConfig };
