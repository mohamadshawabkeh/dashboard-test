'use client';

import { useI18n } from '@/contexts/I18nContext';
import { useTheme } from '@/contexts/ThemeContext';
import { getThemeColors } from '@/lib/theme';
import { Building2 } from 'lucide-react';

export default function DashboardLoading() {
  const { t } = useI18n();
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const colors = getThemeColors(isDark);
  
  return (
    <div 
      className="min-h-screen flex flex-col justify-center items-center transition-colors duration-200"
      style={{
        background: isDark 
          ? 'linear-gradient(to bottom right, #000000, #581c87, #000000)'
          : 'linear-gradient(to bottom right, #f9fafb, rgba(219, 234, 254, 0.3), rgba(243, 232, 255, 0.3))',
      }}
    >
      <div className="relative w-32 h-32 flex items-center justify-center">
        <div 
          className="absolute inset-0 rounded-full border-4 border-t-transparent animate-rotate"
          style={{
            borderColor: isDark ? '#581c87' : '#8b5cf6',
            borderTopColor: 'transparent',
          }}
        ></div>
        <div 
          className="relative w-24 h-24 rounded-2xl bg-gradient-to-br from-blue-600 via-purple-600 to-pink-600 flex items-center justify-center shadow-2xl"
        >
          <Building2 className="w-12 h-12 text-white" />
        </div>
      </div>
      <p 
        className="text-center text-lg font-medium mt-8"
        style={{ color: colors.text.secondary }}
      >
        {t('dashboard.loadingProjects')}
      </p>
    </div>
  );
}
