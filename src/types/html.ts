import { HTMLAttributes, ReactNode } from 'react';

/**
 * Attributs data-* communs utilisés dans l'application
 * @see https://developer.mozilla.org/fr/docs/Web/HTML/Global_attributes/data-*
 */
export type DataAttributes = {
  'data-testid'?: string;
  'data-role'?: string;
  'data-state'?: 'open' | 'closed';
  'data-loading'?: boolean;
  'data-error'?: boolean;
  'data-success'?: boolean;
};

/**
 * Props HTML de base pour tous les éléments
 */
export type HtmlProps = {
  htmlProps?: {
    className?: string;
    htmlAttributes?: HTMLAttributes<HTMLElement>;
    dataAttributes?: DataAttributes;
  };
};

/**
 * Type utilitaire pour le pattern asChild
 * À importer uniquement si nécessaire
 */
export type AsChildProps = {
  asChild?: boolean;
  children?: ReactNode;
};

/**
 * Props spécifiques pour les éléments div
 */
export type DivProps = HtmlProps & {
  htmlProps?: {
    className?: string;
    htmlAttributes?: HTMLAttributes<HTMLDivElement>;
    dataAttributes?: DataAttributes;
  };
};

/**
 * Props spécifiques pour les éléments button
 */
export type ButtonProps = HtmlProps & {
  htmlProps?: {
    className?: string;
    htmlAttributes?: HTMLAttributes<HTMLButtonElement>;
    dataAttributes?: DataAttributes;
  };
};

/**
 * Props spécifiques pour les éléments input
 */
export type InputProps = HtmlProps & {
  htmlProps?: {
    className?: string;
    htmlAttributes?: HTMLAttributes<HTMLInputElement>;
    dataAttributes?: DataAttributes;
  };
};

/**
 * Props spécifiques pour les éléments anchor
 */
export type AnchorProps = HtmlProps & {
  htmlProps?: {
    className?: string;
    htmlAttributes?: HTMLAttributes<HTMLAnchorElement>;
    dataAttributes?: DataAttributes;
  };
};

/**
 * Props spécifiques pour les éléments image
 */
export type ImageProps = HtmlProps & {
  htmlProps: {
    className?: string;
    htmlAttributes: HTMLAttributes<HTMLImageElement> & {
      src: string;
      alt: string;
      width?: number;
      height?: number;
    };
    dataAttributes?: DataAttributes;
  };
};
