'use client';

import { useFormContext } from 'react-hook-form';
import { useI18n } from '@/contexts/I18nContext';
import { useTheme } from '@/contexts/ThemeContext';
import { getThemeColors } from '@/lib/theme';
import type { OnboardingData } from '@/lib/schemas';
import type { Category } from '@/lib/types';

const categories: Category[] = [
  'Carpentry',
  'Painting',
  'Electrical',
  'Plumbing',
  'HVAC',
  'Flooring',
  'Roofing',
  'Landscaping',
];

export default function StepTwo() {
  const { t } = useI18n();
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const colors = getThemeColors(isDark);
  const {
    watch,
    setValue,
    formState: { errors },
  } = useFormContext<OnboardingData>();

  const selectedCategories = watch('categories') || [];

  const toggleCategory = (category: string) => {
    const current = selectedCategories;
    const updated = current.includes(category)
      ? current.filter(c => c !== category)
      : [...current, category];
    setValue('categories', updated, { shouldValidate: true });
  };

  return (
    <div className="space-y-4">
      <div>
        <label 
          className="block text-sm font-medium mb-4"
          style={{ color: colors.text.secondary }}
        >
          {t('signup.selectCategories')}
        </label>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {categories.map(category => {
            const isSelected = selectedCategories.includes(category);
            return (
              <button
                key={category}
                type="button"
                onClick={() => toggleCategory(category)}
                className="px-4 py-3 rounded-lg border-2 transition-all duration-200 text-left transform hover:scale-105 font-medium shadow-sm"
                style={{
                  backgroundColor: isSelected 
                    ? (isDark ? 'rgba(139, 92, 246, 0.2)' : '#dbeafe')
                    : colors.card.background,
                  borderColor: isSelected 
                    ? (isDark ? '#8b5cf6' : '#2563eb')
                    : colors.card.border,
                  color: isSelected 
                    ? (isDark ? colors.text.secondary : '#1e40af')
                    : colors.text.secondary,
                }}
              >
                {category}
              </button>
            );
          })}
        </div>
        {errors.categories && (
          <p 
            className="mt-2 text-sm"
            style={{ color: colors.border.error }}
          >
            {errors.categories.message}
          </p>
        )}
      </div>
    </div>
  );
}
