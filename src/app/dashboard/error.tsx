'use client';

import { useEffect } from 'react';
import { useI18n } from '@/contexts/I18nContext';

interface ErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function Error({ error, reset }: ErrorProps) {
  const { t } = useI18n();
  
  useEffect(() => {
    console.error('Dashboard error:', error);
  }, [error]);

  return (
    <div className="min-h-screen bg-red-50 dark:bg-black dark:bg-gradient-to-br dark:from-black dark:via-purple-950 dark:to-black flex flex-col items-center justify-center p-4 transition-colors duration-200">
      <div className="bg-white dark:bg-black rounded-xl shadow-2xl border border-red-200 dark:border-purple-800 p-8 max-w-md w-full text-center">
        <div className="text-6xl mb-4">⚠️</div>
        <h2 className="text-2xl font-bold text-red-700 dark:text-red-400 mb-4">
          {t('dashboard.dashboardError')}
        </h2>
        <p className="text-lg text-red-600 dark:text-red-300 mb-6">
          {t('dashboard.failedToLoad')}
        </p>
        <button
          onClick={reset}
          className="px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transform hover:scale-105 active:scale-95 shadow-lg"
        >
          {t('dashboard.reloadData')}
        </button>
      </div>
    </div>
  );
}
