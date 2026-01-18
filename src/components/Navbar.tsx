'use client';

import { logoutAction } from '@/actions/auth';
import { useTheme } from '@/contexts/ThemeContext';
import { useI18n } from '@/contexts/I18nContext';
import { getThemeColors } from '@/lib/theme';
import { Moon, Sun, LogOut, Building2, Globe } from 'lucide-react';

export default function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const { locale, setLocale, t } = useI18n();
  const isDark = theme === 'dark';
  const colors = getThemeColors(isDark);

  const handleLogout = async () => {
    await logoutAction();
  };

  const toggleLanguage = () => {
    setLocale(locale === 'en' ? 'ar' : 'en');
  };

  return (
    <nav 
      className="backdrop-blur-xl shadow-lg border-b sticky top-0 z-50 transition-all duration-300"
      style={{
        backgroundColor: colors.background.primary,
        borderColor: colors.border.primary,
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center gap-3 group">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-600 via-purple-600 to-pink-600 rounded-xl flex items-center justify-center shadow-lg transform group-hover:scale-110 transition-transform duration-300">
              <Building2 className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent" style={isDark ? { background: 'linear-gradient(to right, #c084fc, #d8b4fe, #e9d5ff)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' } : {}}>
              Revie
            </h1>
          </div>
          <div className="flex items-center gap-2 sm:gap-3">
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
              className="p-2.5 rounded-xl transition-all duration-200 transform hover:scale-110 active:scale-95 shadow-sm hover:shadow-md"
              style={{
                color: colors.text.secondary,
                backgroundColor: 'transparent',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = isDark ? 'rgba(88, 28, 135, 0.3)' : '#f3f4f6';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = 'transparent';
              }}
              aria-label="Toggle theme"
            >
              {theme === 'light' ? (
                <Moon className="w-5 h-5" />
              ) : (
                <Sun className="w-5 h-5" />
              )}
            </button>
            <button
              onClick={handleLogout}
              className="px-3 sm:px-4 py-2.5 text-xs sm:text-sm font-medium rounded-xl transition-all duration-200 transform hover:scale-105 active:scale-95 shadow-sm hover:shadow-lg flex items-center gap-2"
              style={{
                color: colors.text.secondary,
                backgroundColor: 'transparent',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = isDark ? 'rgba(88, 28, 135, 0.3)' : '#f3f4f6';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = 'transparent';
              }}
            >
              <LogOut className="w-4 h-4" />
              <span className="hidden sm:inline">{t('common.logout')}</span>
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
