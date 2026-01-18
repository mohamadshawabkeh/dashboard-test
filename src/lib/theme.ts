export const lightTheme = {
  background: {
    primary: '#ffffff',
    secondary: '#f9fafb',
    tertiary: '#f3f4f6',
    gradient: 'from-blue-50 via-white to-purple-50',
  },
  text: {
    primary: '#111827',
    secondary: '#6b7280',
    tertiary: '#9ca3af',
  },
  border: {
    primary: '#e5e7eb',
    secondary: '#d1d5db',
    error: '#ef4444',
  },
  card: {
    background: '#ffffff',
    border: '#e5e7eb',
    shadow: 'shadow-lg',
  },
  button: {
    primary: 'from-blue-600 to-purple-600',
    secondary: '#f3f4f6',
    hover: 'from-blue-700 to-purple-700',
  },
  input: {
    background: '#ffffff',
    border: '#d1d5db',
    borderHover: '#9ca3af',
    focus: '#3b82f6',
  },
};

export const darkTheme = {
  background: {
    primary: '#000000',
    secondary: '#000000',
    tertiary: '#000000',
    gradient: 'from-black via-purple-950 to-black',
  },
  text: {
    primary: '#e9d5ff',
    secondary: '#d8b4fe',
    tertiary: '#c084fc',
  },
  border: {
    primary: '#581c87',
    secondary: '#6b21a8',
    error: '#dc2626',
  },
  card: {
    background: '#000000',
    border: '#581c87',
    shadow: 'shadow-2xl',
  },
  button: {
    primary: 'from-blue-500 to-purple-500',
    secondary: '#581c87',
    hover: 'from-blue-600 to-purple-600',
  },
  input: {
    background: '#000000',
    border: '#581c87',
    borderHover: '#6b21a8',
    focus: '#8b5cf6',
  },
};

export const getThemeColors = (isDark: boolean) => {
  return isDark ? darkTheme : lightTheme;
};
