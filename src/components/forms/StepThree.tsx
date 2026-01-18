'use client';

import { useFormContext } from 'react-hook-form';
import { useI18n } from '@/contexts/I18nContext';
import Input from '@/components/ui/Input';
import type { OnboardingData } from '@/lib/schemas';

export default function StepThree() {
  const { t } = useI18n();
  const {
    register,
    formState: { errors, touchedFields },
  } = useFormContext<OnboardingData>();

  const getErrorForField = (fieldName: keyof OnboardingData) => {
    const isTouched = touchedFields[fieldName] === true;
    const error = errors[fieldName];
    return isTouched ? error : undefined;
  };

  return (
    <div className="space-y-5">
      <Input
        label={t('signup.contactName')}
        name="contactName"
        type="text"
        placeholder={t('signup.enterContactName')}
        register={register('contactName')}
        error={getErrorForField('contactName')}
      />
      <Input
        label={t('auth.email')}
        name="email"
        type="email"
        placeholder={t('auth.enterEmail')}
        register={register('email')}
        error={getErrorForField('email')}
      />
      <Input
        label={t('auth.password')}
        name="password"
        type="password"
        placeholder={t('auth.enterPassword')}
        register={register('password')}
        error={getErrorForField('password')}
      />
    </div>
  );
}
