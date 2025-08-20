/*
Mise à jour du hook use-meta-color.ts pour les futurs projets afin de gérer les couleurs de l'application suivant le theme dans le local storage ou le theme du navigateur/système sinon le theme par défaut est le light ou le dark suivant le theme défaut de l'application avant la gestion de theme via un bouton dans le header de l'application, qui injectera le theme dans le local storage si le visiteur revient, il y aura sa préférence de theme dans le local storage.
*/
import * as React from 'react';

import { useTheme } from 'next-themes';

export const META_THEME_COLORS = {
  light: '#ffffff',
  dark: '#09090b'
};

export function useMetaColor() {
  const { resolvedTheme } = useTheme();

  const metaColor = React.useMemo(() => {
    return resolvedTheme !== 'dark' ? META_THEME_COLORS.light : META_THEME_COLORS.dark;
  }, [resolvedTheme]);

  const setMetaColor = React.useCallback((color: string) => {
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', color);
  }, []);

  return {
    metaColor,
    setMetaColor
  };
}
