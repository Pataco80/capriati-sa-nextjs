'use client';

import * as React from 'react'

import {
	Accordion as ShadcnAccordion,
	AccordionContent as ShadcnAccordionContent,
	AccordionItem as ShadcnAccordionItem,
	AccordionTrigger as ShadcnAccordionTrigger
} from '@/components/ui/accordion'
import { type AccordionVariants, accordion } from '@/components/ui/variants/accordion'
import { cn } from '@/lib/utils'
import * as AccordionPrimitive from '@radix-ui/react-accordion'
import { Slot } from '@radix-ui/react-slot'

import { ChevronDown } from 'lucide-react'

/* ── Root ─────────────────────────────── */

export type AccordionProps = React.ComponentProps<typeof ShadcnAccordion> & Partial<AccordionVariants>;

export const Accordion = React.forwardRef<React.ElementRef<typeof AccordionPrimitive.Root>, AccordionProps>(
  ({ className, variant, ...props }, ref) => (
    <ShadcnAccordion
      ref={ref}
      data-slot='accordion'
      className={cn(accordion({ variant }), className)}
      {...props}
    />
  )
);
Accordion.displayName = 'Accordion';

/* ── Item ─────────────────────────────── */

export const AccordionItem = React.forwardRef<
  React.ElementRef<typeof AccordionPrimitive.Item>,
  React.ComponentProps<typeof AccordionPrimitive.Item>
>(({ className, ...props }, ref) => (
  <ShadcnAccordionItem
    ref={ref}
    data-slot='accordion-item'
    className={cn('border-b last:border-b-0', className)}
    {...props}
  />
));
AccordionItem.displayName = 'AccordionItem';

/* ── Header (sémantique, asChild) ─────── */

export type AccordionHeaderProps = {
  className?: string;
  children: React.ReactNode;
};

export function AccordionHeader({ className, children }: AccordionHeaderProps) {
  return (
    <AccordionPrimitive.Header asChild>
      <Slot className={cn('m-0', className)}>{children}</Slot>
    </AccordionPrimitive.Header>
  );
}
AccordionHeader.displayName = 'AccordionHeader';

/* ── Icon Slot ────────────────────────── */

export type AccordionIconProps = {
  className?: string;
  children?: React.ReactNode;
};

export const AccordionIcon: React.FC<AccordionIconProps> = ({ className, children }) => (
  <span
    data-slot='accordion-icon'
    className={cn(
      'text-muted-foreground pointer-events-none size-4 shrink-0 translate-y-0.5 transition-transform duration-200',
      className
    )}>
    {children}
  </span>
);

/* ── Trigger ──────────────────────────── */

export type AccordionTriggerProps = React.ComponentProps<typeof ShadcnAccordionTrigger> & {
  customIcon?: React.ReactNode;
};

export const AccordionTrigger = React.forwardRef<
  React.ElementRef<typeof AccordionPrimitive.Trigger>,
  AccordionTriggerProps
>(({ className, children, customIcon, ...props }, ref) => (
  <ShadcnAccordionTrigger
    ref={ref}
    data-slot='accordion-trigger'
    className={cn('justify-between gap-4', '[&[data-state=open]>[data-slot=accordion-icon]]:rotate-180', className)}
    {...props}>
    {children}
    <AccordionIcon>{customIcon ?? <ChevronDown aria-hidden='true' focusable='false' />}</AccordionIcon>
  </ShadcnAccordionTrigger>
));
AccordionTrigger.displayName = 'AccordionTrigger';

/* ── Content ──────────────────────────── */

export const AccordionContent = React.forwardRef<
  React.ElementRef<typeof AccordionPrimitive.Content>,
  React.ComponentProps<typeof ShadcnAccordionContent>
>(({ className, children, ...props }, ref) => (
  <ShadcnAccordionContent
    ref={ref}
    data-slot='accordion-content'
    className={cn(
      'data-[state=open]:animate-accordion-down data-[state=closed]:animate-accordion-up overflow-hidden',
      className
    )}
    {...props}>
    <div data-slot='accordion-content-inner'>{children}</div>
  </ShadcnAccordionContent>
));
AccordionContent.displayName = 'AccordionContent';
