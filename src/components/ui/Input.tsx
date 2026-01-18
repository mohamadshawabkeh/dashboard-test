'use client';

import { InputHTMLAttributes } from 'react';
import { UseFormRegisterReturn, FieldError } from 'react-hook-form';
import { useTheme } from '@/contexts/ThemeContext';
import { getThemeColors } from '@/lib/theme';

interface InputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'name'> {
  label: string;
  name: string;
  register?: UseFormRegisterReturn;
  error?: FieldError;
  className?: string;
}

export default function Input({
  label,
  name,
  register,
  error,
  className = '',
  ...props
}: InputProps) {
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const colors = getThemeColors(isDark);

  const shouldShowError = !!error;

  return (
    <div className="w-full">
      {label && (
        <label 
          htmlFor={name} 
          className="block text-sm font-medium mb-2"
          style={{ color: colors.text.secondary }}
        >
          {label}
        </label>
      )}
      <input
        id={name}
        className={`w-full px-4 py-3 border-2 rounded-xl focus:outline-none focus:ring-2 focus:border-transparent transition-all duration-200 shadow-sm hover:shadow-md ${className}`}
        style={{
          backgroundColor: colors.input.background,
          borderColor: shouldShowError ? colors.border.error : colors.input.border,
          color: colors.text.primary,
        }}
        onFocus={(e) => {
          e.target.style.borderColor = colors.input.focus;
        }}
        onBlur={(e) => {
          e.target.style.borderColor = shouldShowError ? colors.border.error : colors.input.border;
        }}
        placeholder={props.placeholder}
        {...register}
        {...props}
      />
      {shouldShowError && (
        <p 
          className="mt-2 text-sm font-medium animate-fade-in"
          style={{ color: colors.border.error }}
        >
          {error.message}
        </p>
      )}
    </div>
  );
}
