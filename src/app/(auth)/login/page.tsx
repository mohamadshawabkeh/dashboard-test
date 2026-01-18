'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { createLoginSchema, type LoginData } from '@/lib/schemas';
import { loginAction } from '@/actions/auth';
import { useI18n } from '@/contexts/I18nContext';
import { useTheme } from '@/contexts/ThemeContext';
import { getThemeColors } from '@/lib/theme';
import AuthHeader from '@/components/AuthHeader';
import Input from '@/components/ui/Input';
import Button from '@/components/ui/Button';
import Card from '@/components/ui/Card';
import Link from 'next/link';
import { useState } from 'react';
import { LogIn, Building2, Mail, Lock } from 'lucide-react';

export default function LoginPage() {
  const [serverError, setServerError] = useState<string | null>(null);
  const { t } = useI18n();
  
  const LoginSchema = createLoginSchema(t);
  
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginData>({
    resolver: zodResolver(LoginSchema),
    mode: 'onBlur',
    reValidateMode: 'onChange',
  });

  const onSubmit = async (data: LoginData) => {
    setServerError(null);
    const result = await loginAction(data);
    if (result?.error) {
      setServerError(result.error);
    }
  };

  return (
    <LoginPageWrapper>
      <AuthHeader />
      <LoginFormContent 
        register={register}
        handleSubmit={handleSubmit(onSubmit)}
        errors={errors}
        isSubmitting={isSubmitting}
        serverError={serverError}
      />
    </LoginPageWrapper>
  );
}

function LoginPageWrapper({ children }: { children: React.ReactNode }) {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <div 
      className="min-h-screen bg-gradient-to-br py-12 px-4 sm:px-6 lg:px-8 flex items-center justify-center transition-colors duration-200 relative"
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

function LoginFormContent({ register, handleSubmit, errors, isSubmitting, serverError }: any) {
  const { t } = useI18n();
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const colors = getThemeColors(isDark);

  return (
    <div className="max-w-md w-full">
      <div className="text-center mb-8 animate-fade-in">
        <div className="inline-block mb-4 animate-bounce-slow">
          <div className="w-20 h-20 bg-gradient-to-br from-blue-600 via-purple-600 to-pink-600 rounded-2xl flex items-center justify-center shadow-2xl transform rotate-3 hover:rotate-0 transition-all duration-300 hover:scale-110">
            <Building2 className="w-10 h-10 text-white" />
          </div>
        </div>
        <h1 className="text-4xl sm:text-5xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent mb-3" style={isDark ? { background: 'linear-gradient(to right, #c084fc, #d8b4fe, #e9d5ff)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' } : {}}>
          {t('auth.welcomeBack')}
        </h1>
        <p 
          className="text-lg"
          style={{ color: colors.text.secondary }}
        >
          {t('auth.signIn')}
        </p>
      </div>

      <Card className="shadow-2xl border-0 animate-fade-in">
        <form onSubmit={handleSubmit} className="space-y-6">
          {serverError && (
            <div 
              className="p-4 border-2 rounded-xl animate-shake"
              style={{
                backgroundColor: isDark ? 'rgba(220, 38, 38, 0.2)' : '#fef2f2',
                borderColor: colors.border.error,
              }}
            >
              <p 
                className="text-sm font-medium"
                style={{ color: colors.border.error }}
              >
                {serverError}
              </p>
            </div>
          )}

          <div className="space-y-1">
            <label 
              className="flex items-center text-sm font-medium mb-2 gap-2"
              style={{ color: colors.text.secondary }}
            >
              <Mail className="w-4 h-4" style={{ color: isDark ? colors.text.tertiary : '#2563eb' }} />
              {t('auth.email')}
            </label>
            <Input
              label=""
              name="email"
              type="email"
              placeholder={t('auth.enterEmail')}
              register={register('email')}
              error={errors.email}
              className="mt-0"
            />
          </div>

          <div className="space-y-1">
            <label 
              className="flex items-center text-sm font-medium mb-2 gap-2"
              style={{ color: colors.text.secondary }}
            >
              <Lock className="w-4 h-4" style={{ color: isDark ? colors.text.tertiary : '#9333ea' }} />
              {t('auth.password')}
            </label>
            <Input
              label=""
              name="password"
              type="password"
              placeholder={t('auth.enterPassword')}
              register={register('password')}
              error={errors.password}
              className="mt-0"
            />
          </div>

          <Button type="submit" disabled={isSubmitting} className="w-full flex items-center justify-center gap-2 rtl:flex-row-reverse">
            <LogIn className="w-4 h-4" />
            <span>{isSubmitting ? t('common.loading') : t('common.login')}</span>
          </Button>

          <div 
            className="text-center pt-4 border-t"
            style={{ borderColor: colors.border.primary }}
          >
            <p 
              className="text-sm"
              style={{ color: colors.text.secondary }}
            >
              {t('auth.dontHaveAccount')}{' '}
              <Link
                href="/signup"
                className="font-semibold transition-colors hover:underline"
                style={{ color: isDark ? colors.text.tertiary : '#2563eb' }}
              >
                {t('common.signup')}
              </Link>
            </p>
          </div>
        </form>
      </Card>
    </div>
  );
}
