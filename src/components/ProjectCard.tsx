'use client';

import type { Project } from '@/lib/types';
import { useI18n } from '@/contexts/I18nContext';
import { useTheme } from '@/contexts/ThemeContext';
import { getThemeColors } from '@/lib/theme';
import { MapPin, Calendar, Hammer, Paintbrush, Zap, Wrench, Wind, HardHat, Home, Trees } from 'lucide-react';

interface ProjectCardProps {
  project: Project;
}

const typeIcons: Record<string, typeof Hammer> = {
  'Carpentry': Hammer,
  'Painting': Paintbrush,
  'Electrical': Zap,
  'Plumbing': Wrench,
  'HVAC': Wind,
  'Flooring': HardHat,
  'Roofing': Home,
  'Landscaping': Trees,
  'نجارة': Hammer,
  'دهان': Paintbrush,
  'كهرباء': Zap,
  'سباكة': Wrench,
  'تدفئة وتبريد': Wind,
  'أرضيات': HardHat,
  'أسقف': Home,
  'تنسيق حدائق': Trees,
};

export default function ProjectCard({ project }: ProjectCardProps) {
  const { t, locale } = useI18n();
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const colors = getThemeColors(isDark);

  const formattedDate = new Date(project.date).toLocaleDateString(
    locale === 'ar' ? 'ar-SA' : 'en-GB',
    locale === 'ar'
      ? {
          year: 'numeric',
          month: 'long',
          day: 'numeric',
          calendar: 'gregory',
        }
      : {
          year: 'numeric',
          month: 'long',
          day: 'numeric',
        }
  );

  const Icon = typeIcons[project.type] || Hammer;

  const getStatusStyle = (status: string) => {
    if (status.includes('مكتمل') || status === 'Completed') {
      return isDark 
        ? { bg: 'rgba(34, 197, 94, 0.2)', text: '#86efac', border: '#16a34a' }
        : { bg: '#dcfce7', text: '#166534', border: '#86efac' };
    }
    if (status.includes('قيد التنفيذ') || status === 'In Progress') {
      return isDark
        ? { bg: 'rgba(234, 179, 8, 0.2)', text: '#fde047', border: '#ca8a04' }
        : { bg: '#fef9c3', text: '#854d0e', border: '#fde047' };
    }
    return isDark
      ? { bg: 'rgba(139, 92, 246, 0.2)', text: colors.text.secondary, border: colors.border.primary }
      : { bg: '#f3f4f6', text: '#374151', border: '#d1d5db' };
  };

  const statusStyle = getStatusStyle(project.status);

  return (
    <div 
      className="group rounded-2xl shadow-lg border p-6 hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 hover:scale-[1.02] relative overflow-hidden"
      style={{
        backgroundColor: colors.card.background,
        borderColor: colors.card.border,
      }}
    >
      <div 
        className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br rounded-full -mr-16 -mt-16 blur-2xl group-hover:opacity-20 transition-all duration-300"
        style={{
          backgroundColor: isDark ? 'rgba(88, 28, 135, 0.3)' : 'rgba(59, 130, 246, 0.1)',
        }}
      ></div>
      
      <div className="relative z-10">
        <div className="flex justify-between items-start mb-5">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 shadow-lg group-hover:shadow-xl transform group-hover:rotate-12 transition-all duration-300">
              <Icon className="w-5 h-5 text-white" />
            </div>
            <h3 
              className="text-lg font-bold group-hover:text-blue-600 transition-colors"
              style={{ color: colors.text.primary }}
            >
              {project.type}
            </h3>
          </div>
          <span 
            className="px-3 py-1.5 rounded-full text-xs font-semibold border-2 shadow-sm"
            style={{
              backgroundColor: statusStyle.bg,
              color: statusStyle.text,
              borderColor: statusStyle.border,
            }}
          >
            {project.status}
          </span>
        </div>

        <div className="space-y-3">
          <div 
            className="flex items-center text-sm transition-colors"
            style={{ color: colors.text.secondary }}
          >
            <div 
              className="p-1.5 rounded-lg mr-3 rtl:mr-0 rtl:ml-3"
              style={{
                backgroundColor: isDark ? 'rgba(139, 92, 246, 0.2)' : '#dbeafe',
              }}
            >
              <MapPin 
                className="w-4 h-4" 
                style={{ color: isDark ? colors.text.tertiary : '#2563eb' }}
              />
            </div>
            <span className="font-semibold mr-2 rtl:mr-0 rtl:ml-2">{t('dashboard.location')}:</span>
            <span>{project.location}</span>
          </div>
          <div 
            className="flex items-center text-sm transition-colors"
            style={{ color: colors.text.secondary }}
          >
            <div 
              className="p-1.5 rounded-lg mr-3 rtl:mr-0 rtl:ml-3"
              style={{
                backgroundColor: isDark ? 'rgba(139, 92, 246, 0.2)' : '#f3e8ff',
              }}
            >
              <Calendar 
                className="w-4 h-4" 
                style={{ color: isDark ? colors.text.tertiary : '#9333ea' }}
              />
            </div>
            <span className="font-semibold mr-2 rtl:mr-0 rtl:ml-2">{t('dashboard.date')}:</span>
            <span>{formattedDate}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
