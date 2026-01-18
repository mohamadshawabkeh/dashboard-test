import { z } from 'zod';

export const createOnboardingSchema = (t: (key: string) => string) => {
  return z.object({
    companyName: z.string().min(2, t('validation.companyNameMin')),
    licenseNumber: z.string().min(5, t('validation.licenseNumberMin')),
    location: z.string().min(2, t('validation.locationMin')),
    categories: z.array(z.string()).min(1, t('validation.selectOneCategory')),
    contactName: z.string().min(2, t('validation.contactNameMin')),
    email: z.string().email(t('validation.emailInvalid')),
    password: z.string().min(8, t('validation.passwordMin')),
  });
};

export const createLoginSchema = (t: (key: string) => string) => {
  return z.object({
    email: z.string().email(t('validation.emailInvalid')),
    password: z.string().min(1, t('validation.passwordRequired')),
  });
};

export type OnboardingData = z.infer<ReturnType<typeof createOnboardingSchema>>;
export type LoginData = z.infer<ReturnType<typeof createLoginSchema>>;
