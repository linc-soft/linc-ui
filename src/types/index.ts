// TypeScript type definitions
// This file will contain shared types and interfaces

import { Theme } from '@mui/material/styles';

// Base component props interface
export interface BaseComponentProps {
  className?: string;
  children?: React.ReactNode;
  'data-testid'?: string;
}

// Theme-related types
export type CustomTheme = Theme;

// Component library interface (will be expanded)
export interface ComponentLibrary {
  // Components will be added here as they are implemented
}

// Export Material-UI types for convenience
export type { Theme, ThemeOptions } from '@mui/material/styles';
