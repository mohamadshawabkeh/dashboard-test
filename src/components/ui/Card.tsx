'use client';

import { ReactNode } from 'react';
import { useTheme } from '@/contexts/ThemeContext';
import { getThemeColors } from '@/lib/theme';

interface CardProps {
  children: ReactNode;
  className?: string;
}

export default function Card({ children, className = '' }: CardProps) {
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const colors = getThemeColors(isDark);

  return (
    <div 
      className={`rounded-xl shadow-lg border p-6 ${className}`}
      style={{
        backgroundColor: colors.card.background,
        borderColor: colors.card.border,
        color: colors.text.primary,
      }}
    >
      {children}
    </div>
  );
}
