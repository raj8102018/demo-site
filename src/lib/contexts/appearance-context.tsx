'use client';

import React, { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { useTheme } from 'next-themes';

export type Theme = 'light' | 'dark' | 'system';
export type AccentColor = 'emerald' | 'blue' | 'purple' | 'orange' | 'pink' | 'red' | 'grey';
export type FontSize = 'small' | 'medium' | 'large';

interface AppearanceSettings {
  theme: Theme;
  accentColor: AccentColor;
  fontSize: FontSize;
  compactMode: boolean;
  showAnimations: boolean;
}

interface AppearanceContextType {
  settings: AppearanceSettings;
  updateSettings: (newSettings: Partial<AppearanceSettings>) => void;
  resetSettings: () => void;
}

const defaultSettings: AppearanceSettings = {
  theme: 'system',
  accentColor: 'emerald',
  fontSize: 'medium',
  compactMode: false,
  showAnimations: true,
};

const AppearanceContext = createContext<AppearanceContextType | undefined>(undefined);

interface AppearanceProviderProps {
  children: ReactNode;
}

export function AppearanceProvider({ children }: AppearanceProviderProps) {
  const { theme, setTheme } = useTheme();
  const [settings, setSettings] = useState<AppearanceSettings>(defaultSettings);
  const [mounted, setMounted] = useState(false);

  // Load settings from localStorage on mount
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const savedSettings = localStorage.getItem('kriyzen-appearance-settings');
      if (savedSettings) {
        try {
          const parsedSettings = JSON.parse(savedSettings);
          
          // Migrate 'black' accent color to 'grey' if it exists
          if (parsedSettings.accentColor === 'black') {
            parsedSettings.accentColor = 'grey';
            // Save the migrated settings back to localStorage
            localStorage.setItem('kriyzen-appearance-settings', JSON.stringify(parsedSettings));
          }
          
          setSettings({ ...defaultSettings, ...parsedSettings });
        } catch (error) {
          console.error('Error parsing appearance settings:', error);
        }
      }
      setMounted(true);
    }
  }, []);

  // Apply theme changes to next-themes
  useEffect(() => {
    if (mounted && settings.theme !== 'system') {
      setTheme(settings.theme);
    }
  }, [settings.theme, setTheme, mounted]);

  // Apply CSS custom properties for accent color and font size
  useEffect(() => {
    if (mounted && typeof window !== 'undefined') {
      const root = document.documentElement;
      
      // Apply accent color with full color palette
      const accentColorPalettes: Record<AccentColor, {
        50: string;
        100: string;
        200: string;
        300: string;
        400: string;
        500: string;
        600: string;
        700: string;
        800: string;
        900: string;
      }> = {
        emerald: {
          50: '#ecfdf5',
          100: '#d1fae5',
          200: '#a7f3d0',
          300: '#6ee7b7',
          400: '#34d399',
          500: '#10b981',
          600: '#059669',
          700: '#047857',
          800: '#065f46',
          900: '#064e3b',
        },
        blue: {
          50: '#eff6ff',
          100: '#dbeafe',
          200: '#bfdbfe',
          300: '#93c5fd',
          400: '#60a5fa',
          500: '#3b82f6',
          600: '#2563eb',
          700: '#1d4ed8',
          800: '#1e40af',
          900: '#1e3a8a',
        },
        purple: {
          50: '#faf5ff',
          100: '#f3e8ff',
          200: '#e9d5ff',
          300: '#d8b4fe',
          400: '#c084fc',
          500: '#a855f7',
          600: '#9333ea',
          700: '#7c3aed',
          800: '#6b21a8',
          900: '#581c87',
        },
        orange: {
          50: '#fff7ed',
          100: '#ffedd5',
          200: '#fed7aa',
          300: '#fdba74',
          400: '#fb923c',
          500: '#f97316',
          600: '#ea580c',
          700: '#c2410c',
          800: '#9a3412',
          900: '#7c2d12',
        },
        pink: {
          50: '#fdf2f8',
          100: '#fce7f3',
          200: '#fbcfe8',
          300: '#f9a8d4',
          400: '#f472b6',
          500: '#ec4899',
          600: '#db2777',
          700: '#be185d',
          800: '#9d174d',
          900: '#831843',
        },
        red: {
          50: '#fef2f2',
          100: '#fee2e2',
          200: '#fecaca',
          300: '#fca5a5',
          400: '#f87171',
          500: '#ef4444',
          600: '#dc2626',
          700: '#b91c1c',
          800: '#991b1b',
          900: '#7f1d1d',
        },
        grey: {
          50: '#f9fafb',
          100: '#f3f4f6',
          200: '#e5e7eb',
          300: '#d1d5db',
          400: '#9ca3af',
          500: '#6b7280',
          600: '#4b5563',
          700: '#374151',
          800: '#1f2937',
          900: '#111827',
        },
      };
      
      const palette = accentColorPalettes[settings.accentColor] || accentColorPalettes.emerald;
      root.style.setProperty('--accent-color', palette[500]);
      root.style.setProperty('--accent-color-50', palette[50]);
      root.style.setProperty('--accent-color-100', palette[100]);
      root.style.setProperty('--accent-color-200', palette[200]);
      root.style.setProperty('--accent-color-300', palette[300]);
      root.style.setProperty('--accent-color-400', palette[400]);
      root.style.setProperty('--accent-color-500', palette[500]);
      root.style.setProperty('--accent-color-600', palette[600]);
      root.style.setProperty('--accent-color-700', palette[700]);
      root.style.setProperty('--accent-color-800', palette[800]);
      root.style.setProperty('--accent-color-900', palette[900]);

      // Apply font size
      const fontSizeMap: Record<FontSize, string> = {
        small: '14px',
        medium: '16px',
        large: '18px',
      };
      
      root.style.setProperty('--base-font-size', fontSizeMap[settings.fontSize]);
      
      // Apply compact mode
      if (settings.compactMode) {
        root.classList.add('compact-mode');
      } else {
        root.classList.remove('compact-mode');
      }

      // Apply animations
      if (!settings.showAnimations) {
        root.classList.add('no-animations');
      } else {
        root.classList.remove('no-animations');
      }
    }
  }, [settings, mounted]);

  const updateSettings = (newSettings: Partial<AppearanceSettings>) => {
    const updatedSettings = { ...settings, ...newSettings };
    setSettings(updatedSettings);
    
    // Save to localStorage
    if (typeof window !== 'undefined') {
      localStorage.setItem('kriyzen-appearance-settings', JSON.stringify(updatedSettings));
    }
  };

  const resetSettings = () => {
    setSettings(defaultSettings);
    if (typeof window !== 'undefined') {
      localStorage.removeItem('kriyzen-appearance-settings');
    }
  };

  if (!mounted) {
    return <>{children}</>;
  }

  return (
    <AppearanceContext.Provider value={{ settings, updateSettings, resetSettings }}>
      {children}
    </AppearanceContext.Provider>
  );
}

export function useAppearance() {
  const context = useContext(AppearanceContext);
  if (context === undefined) {
    throw new Error('useAppearance must be used within an AppearanceProvider');
  }
  return context;
}
