import { createContext, useContext } from 'react';

/**
 * Represents the active portfolio view mode.
 * - 'hybrid': Design Technologist (root `/`) — full spectrum
 * - 'dev': Front-End React Developer (`/dev`) — engineering-focused
 * - 'design': Digital & Web Designer (`/design`) — creative-focused
 */
export type ViewMode = 'hybrid' | 'dev' | 'design';

export const RouteContext = createContext<ViewMode>('hybrid');

/**
 * Hook to read the active view mode from context.
 * Use in any component that needs to adapt its content per route.
 */
export function useViewMode(): ViewMode {
  return useContext(RouteContext);
}
