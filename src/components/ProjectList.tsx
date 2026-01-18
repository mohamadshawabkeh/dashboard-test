'use client';

import { useState, useMemo } from 'react';
import type { Project } from '@/lib/types';
import { useTheme } from '@/contexts/ThemeContext';
import { useI18n } from '@/contexts/I18nContext';
import { getThemeColors } from '@/lib/theme';
import ProjectCard from './ProjectCard';
import { Grid3x3, List, Table, Filter, ChevronDown, ArrowUpDown, Hammer, Paintbrush, Zap, Wrench, Wind, HardHat, Home, Trees, MapPin, Calendar } from 'lucide-react';

interface ProjectListProps {
  projects: Project[];
}

type ViewType = 'grid' | 'list' | 'table';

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

const getStatusKey = (status: string): string => {
  if (status.includes('مكتمل') || status === 'Completed') return 'Completed';
  if (status.includes('قيد التنفيذ') || status === 'In Progress') return 'In Progress';
  return 'Pending';
};

export default function ProjectList({ projects }: ProjectListProps) {
  const { theme } = useTheme();
  const { t, locale } = useI18n();
  const isDark = theme === 'dark';
  const colors = getThemeColors(isDark);
  const [viewType, setViewType] = useState<ViewType>('grid');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [showFilter, setShowFilter] = useState(false);
  const [locationFilter, setLocationFilter] = useState<string>('all');
  const [showLocationFilter, setShowLocationFilter] = useState(false);
  const [dateSort, setDateSort] = useState<string>('newest');
  const [showDateSort, setShowDateSort] = useState(false);

  const statusOptions = [
    { key: 'all', label: t('dashboard.allStatuses') },
    { key: 'Completed', label: t('dashboard.completed') },
    { key: 'In Progress', label: t('dashboard.inProgress') },
    { key: 'Pending', label: t('dashboard.pending') },
  ];

  const locationOptions = useMemo(() => {
    const uniqueLocations = Array.from(new Set(projects.map(p => p.location))).sort();
    return [
      { key: 'all', label: t('dashboard.allLocations') },
      ...uniqueLocations.map(location => ({ key: location, label: location })),
    ];
  }, [projects, t]);

  const filteredProjects = useMemo(() => {
    let filtered = projects;
    
    if (statusFilter !== 'all') {
      filtered = filtered.filter(project => {
        const projectStatusKey = getStatusKey(project.status);
        return projectStatusKey === statusFilter;
      });
    }
    
    if (locationFilter !== 'all') {
      filtered = filtered.filter(project => project.location === locationFilter);
    }
    
    const sorted = [...filtered].sort((a, b) => {
      const dateA = new Date(a.date).getTime();
      const dateB = new Date(b.date).getTime();
      return dateSort === 'newest' ? dateB - dateA : dateA - dateB;
    });
    
    return sorted;
  }, [projects, statusFilter, locationFilter, dateSort]);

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

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString(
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
  };

  if (projects.length === 0) {
    return (
      <div 
        className="text-center py-12 rounded-xl shadow-lg border"
        style={{
          backgroundColor: colors.card.background,
          borderColor: colors.card.border,
        }}
      >
        <div className="text-6xl mb-4">📭</div>
        <p 
          className="text-lg"
          style={{ color: colors.text.secondary }}
        >
          {t('dashboard.noProjectsFound')}
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div 
        className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 p-4 rounded-xl border"
        style={{
          backgroundColor: colors.card.background,
          borderColor: colors.card.border,
        }}
      >
        <div className="flex flex-wrap items-center gap-3 w-full sm:w-auto">
          <div className="relative w-full sm:w-auto">
            <button
              onClick={() => {
                setShowFilter(!showFilter);
                setShowLocationFilter(false);
                setShowDateSort(false);
              }}
              className="flex items-center gap-2 w-full sm:w-auto px-4 py-2 rounded-lg border-2 transition-all duration-200 hover:shadow-md"
              style={{
                backgroundColor: colors.input.background,
                borderColor: colors.input.border,
                color: colors.text.primary,
              }}
            >
              <Filter className="w-4 h-4" />
              <span className="text-sm font-medium">{t('dashboard.filterByStatus')}</span>
              <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${showFilter ? 'rotate-180' : ''}`} />
            </button>
            {showFilter && (
              <div 
                className="absolute top-full left-0 mt-2 w-full sm:w-48 rounded-lg border-2 shadow-xl z-50"
                style={{
                  backgroundColor: colors.card.background,
                  borderColor: colors.card.border,
                }}
              >
                {statusOptions.map(option => (
                  <button
                    key={option.key}
                    onClick={() => {
                      setStatusFilter(option.key);
                      setShowFilter(false);
                    }}
                    className="w-full text-left px-4 py-2 text-sm transition-colors duration-200 first:rounded-t-lg last:rounded-b-lg hover:shadow-sm"
                    style={{
                      backgroundColor: statusFilter === option.key 
                        ? (isDark ? 'rgba(88, 28, 135, 0.3)' : '#e5e7eb')
                        : 'transparent',
                      color: colors.text.primary,
                    }}
                  >
                    {option.label}
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="relative w-full sm:w-auto">
            <button
              onClick={() => {
                setShowLocationFilter(!showLocationFilter);
                setShowFilter(false);
                setShowDateSort(false);
              }}
              className="flex items-center gap-2 w-full sm:w-auto px-4 py-2 rounded-lg border-2 transition-all duration-200 hover:shadow-md"
              style={{
                backgroundColor: colors.input.background,
                borderColor: colors.input.border,
                color: colors.text.primary,
              }}
            >
              <MapPin className="w-4 h-4" />
              <span className="text-sm font-medium">{t('dashboard.filterByLocation')}</span>
              <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${showLocationFilter ? 'rotate-180' : ''}`} />
            </button>
            {showLocationFilter && (
              <div 
                className="absolute top-full left-0 mt-2 w-full sm:w-48 rounded-lg border-2 shadow-xl z-50 max-h-60 overflow-y-auto"
                style={{
                  backgroundColor: colors.card.background,
                  borderColor: colors.card.border,
                }}
              >
                {locationOptions.map(option => (
                  <button
                    key={option.key}
                    onClick={() => {
                      setLocationFilter(option.key);
                      setShowLocationFilter(false);
                    }}
                    className="w-full text-left px-4 py-2 text-sm transition-colors duration-200 first:rounded-t-lg last:rounded-b-lg hover:shadow-sm"
                    style={{
                      backgroundColor: locationFilter === option.key 
                        ? (isDark ? 'rgba(88, 28, 135, 0.3)' : '#e5e7eb')
                        : 'transparent',
                      color: colors.text.primary,
                    }}
                  >
                    {option.label}
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="relative w-full sm:w-auto">
            <button
              onClick={() => {
                setShowDateSort(!showDateSort);
                setShowFilter(false);
                setShowLocationFilter(false);
              }}
              className="flex items-center gap-2 w-full sm:w-auto px-4 py-2 rounded-lg border-2 transition-all duration-200 hover:shadow-md"
              style={{
                backgroundColor: colors.input.background,
                borderColor: colors.input.border,
                color: colors.text.primary,
              }}
            >
              <ArrowUpDown className="w-4 h-4" />
              <span className="text-sm font-medium">{t('dashboard.sortByDate')}</span>
              <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${showDateSort ? 'rotate-180' : ''}`} />
            </button>
            {showDateSort && (
              <div 
                className="absolute top-full left-0 mt-2 w-full sm:w-48 rounded-lg border-2 shadow-xl z-50"
                style={{
                  backgroundColor: colors.card.background,
                  borderColor: colors.card.border,
                }}
              >
                <button
                  onClick={() => {
                    setDateSort('newest');
                    setShowDateSort(false);
                  }}
                  className="w-full text-left px-4 py-2 text-sm transition-colors duration-200 first:rounded-t-lg last:rounded-b-lg hover:shadow-sm"
                  style={{
                    backgroundColor: dateSort === 'newest' 
                      ? (isDark ? 'rgba(88, 28, 135, 0.3)' : '#e5e7eb')
                      : 'transparent',
                    color: colors.text.primary,
                  }}
                >
                  {t('dashboard.newestFirst')}
                </button>
                <button
                  onClick={() => {
                    setDateSort('oldest');
                    setShowDateSort(false);
                  }}
                  className="w-full text-left px-4 py-2 text-sm transition-colors duration-200 first:rounded-t-lg last:rounded-b-lg hover:shadow-sm"
                  style={{
                    backgroundColor: dateSort === 'oldest' 
                      ? (isDark ? 'rgba(88, 28, 135, 0.3)' : '#e5e7eb')
                      : 'transparent',
                    color: colors.text.primary,
                  }}
                >
                  {t('dashboard.oldestFirst')}
                </button>
              </div>
            )}
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setViewType('grid')}
            className={`p-2.5 rounded-lg border-2 transition-all duration-200 ${
              viewType === 'grid' ? 'shadow-md scale-105' : 'hover:shadow-sm'
            }`}
            style={{
              backgroundColor: viewType === 'grid' 
                ? (isDark ? 'rgba(88, 28, 135, 0.3)' : '#dbeafe')
                : colors.input.background,
              borderColor: viewType === 'grid' 
                ? (isDark ? '#c084fc' : '#2563eb')
                : colors.input.border,
              color: viewType === 'grid' 
                ? (isDark ? '#c084fc' : '#2563eb')
                : colors.text.secondary,
            }}
            aria-label={t('dashboard.gridView')}
          >
            <Grid3x3 className="w-5 h-5" />
          </button>
          <button
            onClick={() => setViewType('list')}
            className={`p-2.5 rounded-lg border-2 transition-all duration-200 ${
              viewType === 'list' ? 'shadow-md scale-105' : 'hover:shadow-sm'
            }`}
            style={{
              backgroundColor: viewType === 'list' 
                ? (isDark ? 'rgba(88, 28, 135, 0.3)' : '#dbeafe')
                : colors.input.background,
              borderColor: viewType === 'list' 
                ? (isDark ? '#c084fc' : '#2563eb')
                : colors.input.border,
              color: viewType === 'list' 
                ? (isDark ? '#c084fc' : '#2563eb')
                : colors.text.secondary,
            }}
            aria-label={t('dashboard.listView')}
          >
            <List className="w-5 h-5" />
          </button>
          <button
            onClick={() => setViewType('table')}
            className={`p-2.5 rounded-lg border-2 transition-all duration-200 ${
              viewType === 'table' ? 'shadow-md scale-105' : 'hover:shadow-sm'
            }`}
            style={{
              backgroundColor: viewType === 'table' 
                ? (isDark ? 'rgba(88, 28, 135, 0.3)' : '#dbeafe')
                : colors.input.background,
              borderColor: viewType === 'table' 
                ? (isDark ? '#c084fc' : '#2563eb')
                : colors.input.border,
              color: viewType === 'table' 
                ? (isDark ? '#c084fc' : '#2563eb')
                : colors.text.secondary,
            }}
            aria-label={t('dashboard.tableView')}
          >
            <Table className="w-5 h-5" />
          </button>
        </div>
      </div>

      {filteredProjects.length === 0 ? (
        <div 
          className="text-center py-12 rounded-xl shadow-lg border"
          style={{
            backgroundColor: colors.card.background,
            borderColor: colors.card.border,
          }}
        >
          <div className="text-6xl mb-4">📭</div>
          <p 
            className="text-lg"
            style={{ color: colors.text.secondary }}
          >
            {t('dashboard.noProjectsFound')}
          </p>
        </div>
      ) : viewType === 'grid' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map(project => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      ) : viewType === 'list' ? (
        <div className="space-y-4">
          {filteredProjects.map(project => {
            const Icon = typeIcons[project.type] || Hammer;
            const statusStyle = getStatusStyle(project.status);
            return (
              <div
                key={project.id}
                className="rounded-xl shadow-lg border p-6 transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
                style={{
                  backgroundColor: colors.card.background,
                  borderColor: colors.card.border,
                }}
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <div className="p-3 rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 shadow-lg">
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 
                        className="text-xl font-bold mb-2"
                        style={{ color: colors.text.primary }}
                      >
                        {project.type}
                      </h3>
                      <div className="flex flex-col sm:flex-row gap-4 text-sm">
                        <div 
                          className="flex items-center gap-2"
                          style={{ color: colors.text.secondary }}
                        >
                          <MapPin className="w-4 h-4" />
                          <span className="font-semibold">{t('dashboard.location')}:</span>
                          <span>{project.location}</span>
                        </div>
                        <div 
                          className="flex items-center gap-2"
                          style={{ color: colors.text.secondary }}
                        >
                          <Calendar className="w-4 h-4" />
                          <span className="font-semibold">{t('dashboard.date')}:</span>
                          <span>{formatDate(project.date)}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  <span 
                    className="px-4 py-2 rounded-full text-sm font-semibold border-2 shadow-sm self-start sm:self-center"
                    style={{
                      backgroundColor: statusStyle.bg,
                      color: statusStyle.text,
                      borderColor: statusStyle.border,
                    }}
                  >
                    {project.status}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div 
          className="rounded-xl shadow-lg border overflow-hidden"
          style={{
            backgroundColor: colors.card.background,
            borderColor: colors.card.border,
          }}
        >
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr 
                  className="border-b-2"
                  style={{ borderColor: colors.border.primary }}
                >
                  <th 
                    className="text-left px-6 py-4 text-sm font-bold uppercase"
                    style={{ color: colors.text.primary }}
                  >
                    {t('dashboard.type')}
                  </th>
                  <th 
                    className="text-left px-6 py-4 text-sm font-bold uppercase"
                    style={{ color: colors.text.primary }}
                  >
                    {t('dashboard.status')}
                  </th>
                  <th 
                    className="text-left px-6 py-4 text-sm font-bold uppercase"
                    style={{ color: colors.text.primary }}
                  >
                    {t('dashboard.location')}
                  </th>
                  <th 
                    className="text-left px-6 py-4 text-sm font-bold uppercase"
                    style={{ color: colors.text.primary }}
                  >
                    {t('dashboard.date')}
                  </th>
                </tr>
              </thead>
              <tbody>
                {filteredProjects.map((project, index) => {
                  const Icon = typeIcons[project.type] || Hammer;
                  const statusStyle = getStatusStyle(project.status);
                  return (
                    <tr
                      key={project.id}
                      className="border-b transition-colors duration-200 hover:shadow-md"
                      style={{
                        borderColor: colors.border.primary,
                        backgroundColor: index % 2 === 0 
                          ? (isDark ? 'rgba(88, 28, 135, 0.05)' : '#f9fafb')
                          : 'transparent',
                      }}
                    >
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="p-2 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 shadow-md">
                            <Icon className="w-4 h-4 text-white" />
                          </div>
                          <span 
                            className="font-semibold"
                            style={{ color: colors.text.primary }}
                          >
                            {project.type}
                          </span>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span 
                          className="px-3 py-1.5 rounded-full text-xs font-semibold border-2 inline-block"
                          style={{
                            backgroundColor: statusStyle.bg,
                            color: statusStyle.text,
                            borderColor: statusStyle.border,
                          }}
                        >
                          {project.status}
                        </span>
                      </td>
                      <td 
                        className="px-6 py-4 text-sm"
                        style={{ color: colors.text.secondary }}
                      >
                        {project.location}
                      </td>
                      <td 
                        className="px-6 py-4 text-sm"
                        style={{ color: colors.text.secondary }}
                      >
                        {formatDate(project.date)}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
