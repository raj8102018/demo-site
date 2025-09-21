/**
 * Kriyzen Design System - Theme Configuration
 * Central theme management with light/dark mode support
 */

import { colors, lightTheme, darkTheme, type Theme } from './colors';

export { colors, lightTheme, darkTheme, type Theme };

// Theme configuration
export const themeConfig = {
  // CSS custom properties for dynamic theming
  cssVariables: {
    light: {
      '--color-primary': colors.primary[600],
      '--color-primary-foreground': '#ffffff',
      '--color-secondary': colors.secondary[600],
      '--color-secondary-foreground': '#ffffff',
      '--color-background': lightTheme.background.primary,
      '--color-foreground': lightTheme.text.primary,
      '--color-muted': lightTheme.background.secondary,
      '--color-muted-foreground': lightTheme.text.secondary,
      '--color-border': lightTheme.border.primary,
      '--color-input': lightTheme.background.primary,
      '--color-ring': lightTheme.border.focus,
      '--color-success': colors.success[500],
      '--color-warning': colors.warning[500],
      '--color-error': colors.error[500],
      '--color-info': colors.info[500],
    },
    dark: {
      '--color-primary': colors.primary[400],
      '--color-primary-foreground': colors.neutral[900],
      '--color-secondary': colors.secondary[400],
      '--color-secondary-foreground': colors.neutral[900],
      '--color-background': darkTheme.background.primary,
      '--color-foreground': darkTheme.text.primary,
      '--color-muted': darkTheme.background.secondary,
      '--color-muted-foreground': darkTheme.text.secondary,
      '--color-border': darkTheme.border.primary,
      '--color-input': darkTheme.background.secondary,
      '--color-ring': darkTheme.border.focus,
      '--color-success': colors.success[400],
      '--color-warning': colors.warning[400],
      '--color-error': colors.error[400],
      '--color-info': colors.info[400],
    },
  },

  // Typography scale
  typography: {
    fontFamily: {
      sans: ['Inter', 'system-ui', 'sans-serif'],
      mono: ['JetBrains Mono', 'Consolas', 'monospace'],
    },
    fontSize: {
      xs: ['0.75rem', { lineHeight: '1rem' }],
      sm: ['0.875rem', { lineHeight: '1.25rem' }],
      base: ['1rem', { lineHeight: '1.5rem' }],
      lg: ['1.125rem', { lineHeight: '1.75rem' }],
      xl: ['1.25rem', { lineHeight: '1.75rem' }],
      '2xl': ['1.5rem', { lineHeight: '2rem' }],
      '3xl': ['1.875rem', { lineHeight: '2.25rem' }],
      '4xl': ['2.25rem', { lineHeight: '2.5rem' }],
      '5xl': ['3rem', { lineHeight: '1' }],
      '6xl': ['3.75rem', { lineHeight: '1' }],
    },
    fontWeight: {
      normal: '400',
      medium: '500',
      semibold: '600',
      bold: '700',
      extrabold: '800',
    },
  },

  // Spacing scale
  spacing: {
    0: '0px',
    1: '0.25rem', // 4px
    2: '0.5rem',  // 8px
    3: '0.75rem', // 12px
    4: '1rem',    // 16px
    5: '1.25rem', // 20px
    6: '1.5rem',  // 24px
    8: '2rem',    // 32px
    10: '2.5rem', // 40px
    12: '3rem',   // 48px
    16: '4rem',   // 64px
    20: '5rem',   // 80px
    24: '6rem',   // 96px
    32: '8rem',   // 128px
  },

  // Border radius scale
  borderRadius: {
    none: '0px',
    sm: '0.125rem',  // 2px
    base: '0.25rem', // 4px
    md: '0.375rem',  // 6px
    lg: '0.5rem',    // 8px
    xl: '0.75rem',   // 12px
    '2xl': '1rem',   // 16px
    '3xl': '1.5rem', // 24px
    full: '9999px',
  },

  // Animation durations
  animation: {
    duration: {
      fast: '150ms',
      normal: '200ms',
      slow: '300ms',
      slower: '500ms',
    },
    easing: {
      linear: 'linear',
      in: 'cubic-bezier(0.4, 0, 1, 1)',
      out: 'cubic-bezier(0, 0, 0.2, 1)',
      inOut: 'cubic-bezier(0.4, 0, 0.2, 1)',
    },
  },

  // Breakpoints for responsive design
  breakpoints: {
    sm: '640px',
    md: '768px',
    lg: '1024px',
    xl: '1280px',
    '2xl': '1536px',
  },

  // Z-index scale
  zIndex: {
    hide: -1,
    auto: 'auto',
    base: 0,
    docked: 10,
    dropdown: 1000,
    sticky: 1100,
    banner: 1200,
    overlay: 1300,
    modal: 1400,
    popover: 1500,
    skipLink: 1600,
    toast: 1700,
    tooltip: 1800,
  },
} as const;

// Export theme utilities
export const getThemeColors = (isDark: boolean = false): Theme => {
  return isDark ? darkTheme : lightTheme;
};

export const getCSSVariables = (isDark: boolean = false) => {
  return isDark ? themeConfig.cssVariables.dark : themeConfig.cssVariables.light;
};
