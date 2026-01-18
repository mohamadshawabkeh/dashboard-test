'use client';

import MultiStepForm from '@/components/forms/MultiStepForm';
import { useI18n } from '@/contexts/I18nContext';
import { useTheme } from '@/contexts/ThemeContext';
import { getThemeColors } from '@/lib/theme';
import AuthHeader from '@/components/AuthHeader';
import Link from 'next/link';
import { ArrowLeft, Building2 } from 'lucide-react';

export default function SignupPage() {
  return (
    <SignupPageWrapper>
      <AuthHeader />
      <SignupContent />
    </SignupPageWrapper>
  );
}

function SignupPageWrapper({ children }: { children: React.ReactNode }) {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <div 
      className="min-h-screen bg-gradient-to-br py-12 px-4 sm:px-6 lg:px-8 transition-colors duration-200 relative"
      style={{
        background: isDark 
          ? 'linear-gradient(to bottom right, #000000, #581c87, #000000)'
          : 'linear-gradient(to bottom right, #dbeafe, #ffffff, #f3e8ff)',
      }}
    >
      {children}
    </div>
  );
}

function SignupContent() {
  const { t } = useI18n();
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const colors = getThemeColors(isDark);

  return (
    <div className="max-w-3xl mx-auto">
      <div className="mb-6">
        <Link
          href="/login"
          className="inline-flex items-center text-sm transition-colors mb-4 group gap-2"
          style={{ color: colors.text.secondary }}
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 rtl:group-hover:translate-x-1 transition-transform" />
          {t('auth.backToLogin')}
        </Link>
      </div>

      <div className="text-center mb-8">
        <div className="inline-block mb-4 animate-bounce-slow">
          <div className="w-20 h-20 bg-gradient-to-br from-blue-600 via-purple-600 to-pink-600 rounded-2xl flex items-center justify-center shadow-2xl transform rotate-3 hover:rotate-0 transition-all duration-300 hover:scale-110">
            <Building2 className="w-10 h-10 text-white" />
          </div>
        </div>
        <h1 className="text-4xl sm:text-5xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent mb-3 animate-fade-in" style={isDark ? { background: 'linear-gradient(to right, #c084fc, #d8b4fe, #e9d5ff)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' } : {}}>
          {t('auth.supplierOnboarding')}
        </h1>
        <p 
          className="text-lg max-w-md mx-auto"
          style={{ color: colors.text.secondary }}
        >
          {t('auth.completeForm')}
        </p>
      </div>
      <MultiStepForm />
    </div>
  );
}
