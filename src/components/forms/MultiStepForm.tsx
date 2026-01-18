'use client';

import { useState, useEffect } from 'react';
import { useForm, FormProvider } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { createOnboardingSchema, type OnboardingData } from '@/lib/schemas';
import { signupAction } from '@/actions/auth';
import { useI18n } from '@/contexts/I18nContext';
import { useTheme } from '@/contexts/ThemeContext';
import { getThemeColors } from '@/lib/theme';
import StepOne from './StepOne';
import StepTwo from './StepTwo';
import StepThree from './StepThree';
import Button from '@/components/ui/Button';
import Card from '@/components/ui/Card';
import { ChevronRight, ChevronLeft } from 'lucide-react';

const steps = [StepOne, StepTwo, StepThree];

export default function MultiStepForm() {
  const [currentStep, setCurrentStep] = useState(0);
  const [serverError, setServerError] = useState<string | null>(null);
  const { t } = useI18n();
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const colors = getThemeColors(isDark);

  const OnboardingSchema = createOnboardingSchema(t);

  const methods = useForm<OnboardingData>({
    resolver: zodResolver(OnboardingSchema),
    mode: 'onBlur',
    reValidateMode: 'onBlur',
    shouldFocusError: false,
    defaultValues: {
      companyName: '',
      licenseNumber: '',
      location: '',
      categories: [],
      contactName: '',
      email: '',
      password: '',
    },
  });

  const { handleSubmit, trigger, formState, clearErrors, resetField } = methods;
  const CurrentStepComponent = steps[currentStep];
  const isLastStep = currentStep === steps.length - 1;

  useEffect(() => {
    if (currentStep === 0) {
      clearErrors(['companyName', 'licenseNumber', 'location']);
      const currentValues = methods.getValues();
      resetField('companyName', { defaultValue: currentValues.companyName, keepTouched: false });
      resetField('licenseNumber', { defaultValue: currentValues.licenseNumber, keepTouched: false });
      resetField('location', { defaultValue: currentValues.location, keepTouched: false });
    } else if (currentStep === 1) {
      clearErrors(['categories']);
      const currentValues = methods.getValues();
      resetField('categories', { defaultValue: currentValues.categories, keepTouched: false });
    } else if (currentStep === 2) {
      clearErrors(['contactName', 'email', 'password']);
      const currentValues = methods.getValues();
      resetField('contactName', { defaultValue: currentValues.contactName, keepTouched: false });
      resetField('email', { defaultValue: currentValues.email, keepTouched: false });
      resetField('password', { defaultValue: currentValues.password, keepTouched: false });
    }
  }, [currentStep, clearErrors, resetField, methods]);

  const validateStep = async (step: number) => {
    if (step === 0) {
      return await trigger(['companyName', 'licenseNumber', 'location'], { 
        shouldFocus: false,
      });
    }
    if (step === 1) {
      return await trigger('categories', { 
        shouldFocus: false,
      });
    }
    return true;
  };

  const handleNext = async () => {
    const isValid = await validateStep(currentStep);
    if (isValid) {
      setServerError(null);
      setCurrentStep(prev => Math.min(prev + 1, steps.length - 1));
    }
  };

  const handlePrevious = () => {
    setServerError(null);
    setCurrentStep(prev => Math.max(prev - 1, 0));
  };

  const onSubmit = async (data: OnboardingData) => {
    setServerError(null);
    const result = await signupAction(data);
    if (result?.error) {
      setServerError(result.error);
    }
  };

  const stepLabels = [
    t('signup.step1'),
    t('signup.step2'),
    t('signup.step3'),
  ];

  return (
    <FormProvider {...methods}>
      <form onSubmit={handleSubmit(onSubmit)} className="w-full max-w-2xl mx-auto">
        <Card className="shadow-2xl border-0">
          <div className="mb-8">
            <div className="flex items-center justify-between mb-4">
              <h2 
                className="text-2xl sm:text-3xl font-bold"
                style={{ color: colors.text.primary }}
              >
                {stepLabels[currentStep]}
              </h2>
              <span className="px-4 py-1.5 rounded-full text-sm font-semibold bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg">
                {t('signup.step')} {currentStep + 1} {t('signup.of')} {steps.length}
              </span>
            </div>
            <div 
              className="w-full rounded-full h-3 overflow-hidden shadow-inner"
              style={{ backgroundColor: isDark ? 'rgba(88, 28, 135, 0.5)' : '#e5e7eb' }}
            >
              <div
                className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 h-3 rounded-full transition-all duration-700 ease-out shadow-lg relative overflow-hidden"
                style={{ width: `${((currentStep + 1) / steps.length) * 100}%` }}
              >
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-shimmer"></div>
              </div>
            </div>
          </div>

          <div className="mb-8 min-h-[320px] animate-fade-in">
            <CurrentStepComponent />
          </div>

          {serverError && (
            <div 
              className="mb-6 p-4 border-2 rounded-xl animate-shake"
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

          <div 
            className="flex justify-between gap-4 pt-6 border-t"
            style={{ borderColor: colors.border.primary }}
          >
            <Button
              type="button"
              variant="secondary"
              onClick={handlePrevious}
              disabled={currentStep === 0}
              className="flex items-center gap-2 rtl:flex-row-reverse"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>{t('common.previous')}</span>
            </Button>
            {isLastStep ? (
              <Button
                type="submit"
                disabled={formState.isSubmitting}
                className="flex items-center gap-2 rtl:flex-row-reverse"
              >
                <span>{formState.isSubmitting ? t('common.loading') : t('common.submit')}</span>
                <ChevronRight className="w-4 h-4" />
              </Button>
            ) : (
              <Button type="button" onClick={handleNext} className="flex items-center gap-2 rtl:flex-row-reverse">
                <span>{t('common.next')}</span>
                <ChevronRight className="w-4 h-4" />
              </Button>
            )}
          </div>
        </Card>
      </form>
    </FormProvider>
  );
}
