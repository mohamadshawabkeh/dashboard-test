'use client';

import { useFormContext } from 'react-hook-form';
import { useI18n } from '@/contexts/I18nContext';
import Input from '@/components/ui/Input';
import type { OnboardingData } from '@/lib/schemas';

export default function StepOne() {
  const { t } = useI18n();
  const {
    register,
    formState: { errors },
  } = useFormContext<OnboardingData>();

  return (
    <div className="space-y-4">
      <Input
        label={t('signup.companyName')}
        name="companyName"
        type="text"
        placeholder={t('signup.enterCompanyName')}
        register={register('companyName')}
        error={errors.companyName}
      />
      <Input
        label={t('signup.licenseNumber')}
        name="licenseNumber"
        type="text"
        placeholder={t('signup.enterLicenseNumber')}
        register={register('licenseNumber')}
        error={errors.licenseNumber}
      />
      <Input
        label={t('signup.location')}
        name="location"
        type="text"
        placeholder={t('signup.enterLocation')}
        register={register('location')}
        error={errors.location}
      />
    </div>
  );
}
