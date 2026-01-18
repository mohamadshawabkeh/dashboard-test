'use client';

import { useTheme } from '@/contexts/ThemeContext';
import { useI18n } from '@/contexts/I18nContext';
import { getThemeColors } from '@/lib/theme';
import { Moon, Sun, Globe } from 'lucide-react';

export default function AuthHeader() {
  const { theme, toggleTheme } = useTheme();
  const { locale, setLocale } = useI18n();
  const isDark = theme === 'dark';
  const colors = getThemeColors(isDark);

  const toggleLanguage = () => {
    setLocale(locale === 'en' ? 'ar' : 'en');
  };

  return (
    <div className="absolute top-4 right-4 sm:top-6 sm:right-6 flex items-center gap-2 sm:gap-3 z-10">
      <button
        onClick={toggleLanguage}
        className="flex items-center gap-2 rounded-xl transition-all duration-200 shadow-sm hover:shadow-md border-2 px-3 py-2 cursor-pointer"
        style={{
          backgroundColor: isDark ? '#581c87' : '#8b5cf6',
          borderColor: isDark ? '#581c87' : '#8b5cf6',
          color: isDark ? '#e9d5ff' : '#ffffff',
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.backgroundColor = isDark ? '#4c1d95' : '#7c3aed';
          e.currentTarget.style.borderColor = isDark ? '#4c1d95' : '#7c3aed';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.backgroundColor = isDark ? '#581c87' : '#8b5cf6';
          e.currentTarget.style.borderColor = isDark ? '#581c87' : '#8b5cf6';
        }}
        aria-label="Toggle language"
      >
        <Globe className="w-5 h-5" />
        <span className="text-xs sm:text-sm font-semibold">
          {locale.toUpperCase()}
        </span>
      </button>
      <button
        onClick={toggleTheme}
        className="p-2.5 rounded-xl backdrop-blur-sm transition-all duration-200 transform hover:scale-110 active:scale-95 shadow-sm hover:shadow-md border"
        style={{
          color: colors.text.secondary,
          backgroundColor: colors.card.background,
          borderColor: colors.border.primary,
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.backgroundColor = isDark ? 'rgba(88, 28, 135, 0.3)' : '#f3f4f6';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.backgroundColor = colors.card.background;
        }}
        aria-label="Toggle theme"
      >
        {theme === 'light' ? (
          <Moon className="w-5 h-5" />
        ) : (
          <Sun className="w-5 h-5" />
        )}
      </button>
    </div>
  );
}
