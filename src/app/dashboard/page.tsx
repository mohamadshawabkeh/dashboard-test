'use client';

import { useEffect, useState } from 'react';
import { useI18n } from '@/contexts/I18nContext';
import { useTheme } from '@/contexts/ThemeContext';
import { getThemeColors } from '@/lib/theme';
import { getMockProjects } from '@/lib/mock-data';
import Navbar from '@/components/Navbar';
import DashboardStats from '@/components/DashboardStats';
import DashboardCharts from '@/components/DashboardCharts';
import ProjectList from '@/components/ProjectList';
import DashboardLoading from './loading';
import { FolderKanban } from 'lucide-react';

export default function DashboardPage() {
  const { t, locale } = useI18n();
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const colors = getThemeColors(isDark);
  const [projects, setProjects] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProjects = async () => {
      setLoading(true);
      const data = await getMockProjects(locale);
      setProjects(data);
      setLoading(false);
    };
    fetchProjects();
  }, [locale]);

  if (loading) {
    return <DashboardLoading />;
  }

  return (
    <div 
      className="min-h-screen bg-gradient-to-br transition-colors duration-200"
      style={{
        background: isDark 
          ? 'linear-gradient(to bottom right, #000000, #581c87, #000000)'
          : 'linear-gradient(to bottom right, #f9fafb, rgba(219, 234, 254, 0.3), rgba(243, 232, 255, 0.3))',
      }}
    >
      <Navbar />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8 animate-fade-in">
          <div className="flex items-center gap-4 mb-4">
            <div className="p-3 rounded-xl bg-gradient-to-br from-blue-600 via-purple-600 to-pink-600 shadow-lg">
              <FolderKanban className="w-8 h-8 text-white" />
            </div>
            <div>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent" style={isDark ? { background: 'linear-gradient(to right, #c084fc, #d8b4fe, #e9d5ff)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' } : {}}>
                {t('dashboard.title')}
              </h1>
              <p 
                className="text-base sm:text-lg mt-1"
                style={{ color: colors.text.secondary }}
              >
                {t('dashboard.subtitle')}
              </p>
            </div>
          </div>
        </div>

        <div className="space-y-8">
          <DashboardStats projects={projects} />
          
          <DashboardCharts projects={projects} />

          <div className="mb-6 animate-fade-in">
            <h2 
              className="text-2xl sm:text-3xl font-bold mb-2 flex items-center gap-2"
              style={{ color: colors.text.primary }}
            >
              <FolderKanban className="w-6 h-6" style={{ color: isDark ? colors.text.tertiary : '#2563eb' }} />
              <span>{t('dashboard.allProjects')}</span>
            </h2>
            <p 
              className="text-sm sm:text-base"
              style={{ color: colors.text.secondary }}
            >
              {t('dashboard.viewProjects')}
            </p>
          </div>
          
          <ProjectList projects={projects} />
        </div>
      </main>
    </div>
  );
}
