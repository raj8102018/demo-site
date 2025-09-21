'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ThemeToggle } from '@/components/ui/theme-toggle';
import { useAppearance } from '@/lib/contexts/appearance-context';
import { 
  SunIcon, 
  MoonIcon, 
  ComputerDesktopIcon,
  PaintBrushIcon,
  EyeIcon,
  ArrowPathIcon
} from '@heroicons/react/24/outline';

export function AppearanceSection() {
  const { settings, updateSettings, resetSettings } = useAppearance();
  const [showAnimations, setShowAnimations] = useState(settings.showAnimations);

  // Sync showAnimations state with context
  useEffect(() => {
    setShowAnimations(settings.showAnimations);
  }, [settings.showAnimations]);

  const themeOptions = [
    { id: 'light', name: 'Light', icon: SunIcon, description: 'Clean and bright interface' },
    { id: 'dark', name: 'Dark', icon: MoonIcon, description: 'Easy on the eyes in low light' },
    { id: 'system', name: 'System', icon: ComputerDesktopIcon, description: 'Follows your system preference' }
  ];

  const accentColors = [
    { id: 'emerald', name: 'Emerald', color: 'bg-emerald-500' },
    { id: 'blue', name: 'Blue', color: 'bg-blue-500' },
    { id: 'purple', name: 'Purple', color: 'bg-purple-500' },
    { id: 'orange', name: 'Orange', color: 'bg-orange-500' },
    { id: 'pink', name: 'Pink', color: 'bg-pink-500' },
    { id: 'red', name: 'Red', color: 'bg-red-500' },
    { id: 'grey', name: 'Grey', color: 'bg-gray-500' }
  ];

  const fontSizeOptions = [
    { id: 'small', name: 'Small', description: 'Compact text for more content' },
    { id: 'medium', name: 'Medium', description: 'Balanced readability and space' },
    { id: 'large', name: 'Large', description: 'Larger text for better accessibility' }
  ];

  const handleThemeChange = (theme: 'light' | 'dark' | 'system') => {
    updateSettings({ theme });
  };

  const handleAccentColorChange = (accentColor: 'emerald' | 'blue' | 'purple' | 'orange' | 'pink' | 'red' | 'grey') => {
    updateSettings({ accentColor });
  };

  const handleFontSizeChange = (fontSize: 'small' | 'medium' | 'large') => {
    updateSettings({ fontSize });
  };

  const handleCompactModeChange = (compactMode: boolean) => {
    updateSettings({ compactMode });
  };

  const handleShowAnimationsChange = (showAnimations: boolean) => {
    setShowAnimations(showAnimations);
    updateSettings({ showAnimations });
  };

  return (
    <div className="p-6">
      {/* Header */}
      <div className="mb-6">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
          Appearance
        </h2>
        <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
          Customize how Kriyzen looks and feels
        </p>
      </div>

      <div className="space-y-8">
        {/* Theme Selection */}
        <div>
          <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-4">
            Theme
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {themeOptions.map((theme) => (
              <motion.button
                key={theme.id}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => handleThemeChange(theme.id as any)}
                className={`p-4 rounded-lg border-2 transition-all duration-200 ${
                  settings.theme === theme.id
                    ? 'accent-border bg-accent-50 dark:bg-accent-900/20'
                    : 'border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 hover:border-gray-300 dark:hover:border-gray-600'
                }`}
              >
                <div className="flex items-center space-x-3 mb-2">
                  <theme.icon className={`h-5 w-5 ${
                    settings.theme === theme.id
                      ? 'accent-text'
                      : 'text-gray-600 dark:text-gray-400'
                  }`} />
                  <span className={`font-medium ${
                    settings.theme === theme.id
                      ? 'accent-text'
                      : 'text-gray-900 dark:text-white'
                  }`}>
                    {theme.name}
                  </span>
                </div>
                <p className={`text-xs text-left ${
                  settings.theme === theme.id
                    ? 'accent-text'
                    : 'text-gray-600 dark:text-gray-400'
                }`}>
                  {theme.description}
                </p>
              </motion.button>
            ))}
          </div>
        </div>

        {/* Accent Color */}
        <div>
          <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-4">
            Accent Color
          </h3>
          <div className="flex flex-wrap gap-3">
            {accentColors.map((color) => (
              <button
                key={color.id}
                onClick={() => handleAccentColorChange(color.id as any)}
                className={`relative p-1 rounded-full border-2 transition-all duration-200 ${
                  settings.accentColor === color.id
                    ? 'border-gray-900 dark:border-white'
                    : 'border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600'
                }`}
              >
                <div className={`w-8 h-8 rounded-full ${color.color}`} />
                {settings.accentColor === color.id && (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-3 h-3 bg-white rounded-full" />
                  </div>
                )}
              </button>
            ))}
          </div>
          <p className="text-xs text-gray-500 dark:text-gray-500 mt-2">
            Choose your preferred accent color for buttons and highlights
          </p>
        </div>

        {/* Font Size */}
        <div>
          <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-4">
            Font Size
          </h3>
          <div className="space-y-3">
            {fontSizeOptions.map((option) => (
              <label
                key={option.id}
                className="flex items-center space-x-3 p-3 rounded-lg border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700 cursor-pointer transition-colors"
              >
                <input
                  type="radio"
                  name="fontSize"
                  value={option.id}
                  checked={settings.fontSize === option.id}
                  onChange={(e) => handleFontSizeChange(e.target.value as any)}
                  className="accent-text focus:ring-accent-500"
                />
                <div>
                  <div className="font-medium text-gray-900 dark:text-white">
                    {option.name}
                  </div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">
                    {option.description}
                  </div>
                </div>
              </label>
            ))}
          </div>
        </div>

        {/* Display Options */}
        <div>
          <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-4">
            Display Options
          </h3>
          <div className="space-y-4">
            {/* Compact Mode */}
            <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700 rounded-lg border border-gray-200 dark:border-gray-600">
              <div className="flex items-center space-x-3">
                <EyeIcon className="h-5 w-5 text-gray-600 dark:text-gray-400" />
                <div>
                  <h4 className="text-sm font-medium text-gray-900 dark:text-white">
                    Compact Mode
                  </h4>
                  <p className="text-xs text-gray-600 dark:text-gray-400">
                    Reduce spacing and padding for more content
                  </p>
                </div>
              </div>
              <button
                onClick={() => handleCompactModeChange(!settings.compactMode)}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-accent-500 focus:ring-offset-2 ${
                  settings.compactMode
                    ? 'accent-bg'
                    : 'bg-gray-200 dark:bg-gray-600'
                }`}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                    settings.compactMode ? 'translate-x-6' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>

            {/* Show Animations */}
            <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700 rounded-lg border border-gray-200 dark:border-gray-600">
              <div className="flex items-center space-x-3">
                <PaintBrushIcon className="h-5 w-5 text-gray-600 dark:text-gray-400" />
                <div>
                  <h4 className="text-sm font-medium text-gray-900 dark:text-white">
                    Show Animations
                  </h4>
                  <p className="text-xs text-gray-600 dark:text-gray-400">
                    Enable smooth transitions and micro-interactions
                  </p>
                </div>
              </div>
              <button
                onClick={() => handleShowAnimationsChange(!showAnimations)}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-accent-500 focus:ring-offset-2 ${
                  showAnimations
                    ? 'accent-bg'
                    : 'bg-gray-200 dark:bg-gray-600'
                }`}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                    showAnimations ? 'translate-x-6' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>
          </div>
        </div>

        {/* Preview */}
        <div>
          <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-4">
            Preview
          </h3>
          <div className="p-4 bg-gray-50 dark:bg-gray-700 rounded-lg border border-gray-200 dark:border-gray-600">
            <div className="flex items-center space-x-3 mb-3">
              <div className="w-8 h-8 accent-bg rounded-full flex items-center justify-center">
                <span className="text-white text-sm font-bold">K</span>
              </div>
              <div>
                <div className="text-sm font-medium text-gray-900 dark:text-white">
                  Kriyzen
                </div>
                <div className="text-xs text-gray-600 dark:text-gray-400">
                  Your AI Productivity Coach
                </div>
              </div>
            </div>
            <div className="space-y-2">
              <div className="h-2 accent-bg bg-opacity-30 rounded-full w-3/4"></div>
              <div className="h-2 bg-gray-200 dark:bg-gray-600 rounded-full w-1/2"></div>
              <div className="h-2 bg-gray-200 dark:bg-gray-600 rounded-full w-2/3"></div>
            </div>
            <div className="mt-3 flex space-x-2">
              <div className="px-3 py-1 accent-bg text-white text-xs rounded-full">
                Active
              </div>
              <div className="px-3 py-1 bg-gray-200 dark:bg-gray-600 text-gray-700 dark:text-gray-300 text-xs rounded-full">
                Pending
              </div>
            </div>
            
            {/* Font Size Preview */}
            <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-600">
              <h4 className="text-sm font-medium text-gray-900 dark:text-white mb-2">
                Font Size Preview
              </h4>
              <div className="space-y-1">
                <div className="text-xs text-gray-600 dark:text-gray-400">
                  Small text (12px base)
                </div>
                <div className="text-sm text-gray-700 dark:text-gray-300">
                  Medium text (16px base)
                </div>
                <div className="text-base text-gray-900 dark:text-white font-medium">
                  Large text (18px base)
                </div>
                <div className="text-lg text-gray-900 dark:text-white font-semibold">
                  Heading text (20px base)
                </div>
              </div>
            </div>

            {/* Compact Mode Preview */}
            <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-600">
              <h4 className="text-sm font-medium text-gray-900 dark:text-white mb-2">
                Compact Mode Preview
              </h4>
              <div className="space-y-2">
                <div className="p-4 bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium">Normal Mode</span>
                    <span className="text-xs text-gray-500">More spacing</span>
                  </div>
                  <div className="space-y-2">
                    <div className="h-2 bg-gray-200 dark:bg-gray-600 rounded w-3/4"></div>
                    <div className="h-2 bg-gray-200 dark:bg-gray-600 rounded w-1/2"></div>
                  </div>
                </div>
                <div className="p-2 bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs font-medium">Compact Mode</span>
                    <span className="text-xs text-gray-500">Less spacing</span>
                  </div>
                  <div className="space-y-1">
                    <div className="h-1.5 bg-gray-200 dark:bg-gray-600 rounded w-3/4"></div>
                    <div className="h-1.5 bg-gray-200 dark:bg-gray-600 rounded w-1/2"></div>
                  </div>
                </div>
              </div>
            </div>

            {/* Animations Preview */}
            <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-600">
              <h4 className="text-sm font-medium text-gray-900 dark:text-white mb-2">
                Animations Preview
              </h4>
              <div className="flex space-x-4">
                <div className="flex-1">
                  <div className="p-3 bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700">
                    <div className="flex items-center space-x-2 mb-2">
                      <div className="w-2 h-2 accent-bg rounded-full animate-pulse"></div>
                      <span className="text-xs font-medium">With Animations</span>
                    </div>
                    <div className="space-y-1">
                      <div className="h-1.5 bg-gray-200 dark:bg-gray-600 rounded w-full transition-all duration-300 hover:bg-accent-200 dark:hover:bg-accent-800"></div>
                      <div className="h-1.5 bg-gray-200 dark:bg-gray-600 rounded w-3/4 transition-all duration-300 hover:bg-accent-200 dark:hover:bg-accent-800"></div>
                    </div>
                  </div>
                </div>
                <div className="flex-1">
                  <div className="p-3 bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700">
                    <div className="flex items-center space-x-2 mb-2">
                      <div className="w-2 h-2 accent-bg rounded-full"></div>
                      <span className="text-xs font-medium">No Animations</span>
                    </div>
                    <div className="space-y-1">
                      <div className="h-1.5 bg-gray-200 dark:bg-gray-600 rounded w-full"></div>
                      <div className="h-1.5 bg-gray-200 dark:bg-gray-600 rounded w-3/4"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Save Changes */}
      <div className="mt-8 pt-6 border-t border-gray-200 dark:border-gray-700">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-sm font-medium text-gray-900 dark:text-white">
              Changes Saved Automatically
            </h3>
            <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">
              Your appearance preferences are saved instantly
            </p>
          </div>
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2 text-xs text-gray-500 dark:text-gray-500">
              <div className="w-2 h-2 accent-bg rounded-full"></div>
              <span>Live Preview</span>
            </div>
            <button
              onClick={resetSettings}
              className="flex items-center space-x-2 px-3 py-1 text-xs text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors"
            >
              <ArrowPathIcon className="h-3 w-3" />
              <span>Reset to Default</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
