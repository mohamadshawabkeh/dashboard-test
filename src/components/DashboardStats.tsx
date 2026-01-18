'use client';

import type { Project } from '@/lib/types';
import { useI18n } from '@/contexts/I18nContext';
import { useTheme } from '@/contexts/ThemeContext';
import { getThemeColors } from '@/lib/theme';
import { BarChart3, CheckCircle2, Clock, TrendingUp } from 'lucide-react';

interface DashboardStatsProps {
  projects: Project[];
}

const getStatusKey = (status: string): 'Completed' | 'In Progress' | 'Pending' => {
  if (status.includes('مكتمل') || status === 'Completed') return 'Completed';
  if (status.includes('قيد التنفيذ') || status === 'In Progress') return 'In Progress';
  return 'Pending';
};

export default function DashboardStats({ projects }: DashboardStatsProps) {
  const { t } = useI18n();
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const colors = getThemeColors(isDark);
  
  const totalProjects = projects.length;
  const completed = projects.filter(p => getStatusKey(p.status) === 'Completed').length;
  const inProgress = projects.filter(p => getStatusKey(p.status) === 'In Progress').length;
  const pending = projects.filter(p => getStatusKey(p.status) === 'Pending').length;
  const completionRate = totalProjects > 0 ? Math.round((completed / totalProjects) * 100) : 0;

  const stats = [
    {
      label: t('dashboard.totalProjects'),
      value: totalProjects,
      icon: BarChart3,
      gradient: 'from-blue-500 via-blue-600 to-blue-700',
      lightBg: '#dbeafe',
      textColor: '#2563eb',
      labelColor: '#374151',
    },
    {
      label: t('dashboard.completed'),
      value: completed,
      icon: CheckCircle2,
      gradient: 'from-green-500 via-green-600 to-green-700',
      lightBg: '#dcfce7',
      textColor: '#16a34a',
      labelColor: '#374151',
    },
    {
      label: t('dashboard.inProgress'),
      value: inProgress,
      icon: Clock,
      gradient: 'from-yellow-500 via-yellow-600 to-orange-600',
      lightBg: '#fef3c7',
      textColor: '#ca8a04',
      labelColor: '#374151',
    },
    {
      label: t('dashboard.completionRate'),
      value: `${completionRate}%`,
      icon: TrendingUp,
      gradient: 'from-purple-500 via-purple-600 to-pink-600',
      lightBg: '#f3e8ff',
      textColor: '#9333ea',
      labelColor: '#374151',
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-8">
      {stats.map((stat, index) => {
        const Icon = stat.icon;
        return (
          <div
            key={index}
            className="rounded-2xl shadow-lg border p-6 hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 hover:scale-105 group relative overflow-hidden"
            style={{
              backgroundColor: isDark ? colors.card.background : stat.lightBg,
              borderColor: colors.card.border,
            }}
          >
            <div 
              className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-white/20 to-transparent rounded-full -mr-16 -mt-16 blur-2xl"
              style={{
                backgroundColor: isDark ? 'rgba(88, 28, 135, 0.2)' : 'rgba(255, 255, 255, 0.2)',
              }}
            ></div>
            <div className="relative z-10">
              <div className="flex items-center justify-between mb-4">
                <div className={`p-3 rounded-xl bg-gradient-to-br ${stat.gradient} shadow-lg transform group-hover:rotate-12 transition-transform duration-300`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <div 
                  className="text-3xl sm:text-4xl font-bold"
                  style={{ color: isDark ? colors.text.secondary : stat.textColor }}
                >
                  {stat.value}
                </div>
              </div>
              <p 
                className="text-sm font-semibold uppercase tracking-wide"
                style={{ color: isDark ? colors.text.tertiary : stat.labelColor }}
              >
                {stat.label}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
