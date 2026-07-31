// src/utils/theme.js
// You can customize these based on your logo colors

export const theme = {
  // Primary brand color (extract from your logo's main color)
  primary: {
    50: '#eff6ff',   // Lightest
    100: '#dbeafe',
    200: '#bfdbfe',
    300: '#93c5fd',
    400: '#60a5fa',
    500: '#3b82f6',   // Main brand color
    600: '#2563eb',
    700: '#1d4ed8',
    800: '#1e40af',
    900: '#1e3a8a',   // Darkest
  },
  
  // Secondary brand color (extract from your logo's accent color)
  secondary: {
    50: '#f5f3ff',
    100: '#ede9fe',
    200: '#ddd6fe',
    300: '#c4b5fd',
    400: '#a78bfa',
    500: '#8b5cf6',   // Secondary brand color
    600: '#7c3aed',
    700: '#6d28d9',
    800: '#5b21b6',
    900: '#4c1d95',
  },
  
  // Accent color (if your logo has a third color)
  accent: {
    50: '#fefce8',
    100: '#fef9c3',
    200: '#fef08a',
    300: '#fde047',
    400: '#facc15',
    500: '#eab308',   // Accent color
    600: '#ca8a04',
    700: '#a16207',
    800: '#854d0e',
    900: '#713f12',
  },
  
  // Gradient combinations
  gradients: {
    primary: 'from-blue-600 to-indigo-600',
    secondary: 'from-purple-600 to-pink-600',
    accent: 'from-yellow-400 to-orange-400',
    brand: 'from-blue-600 to-purple-600', // Custom gradient matching your logo
  }
}

export default theme