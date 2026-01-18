'use client';

import {
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  LineChart,
  Line,
} from 'recharts';
import type { Project } from '@/lib/types';
import { useI18n } from '@/contexts/I18nContext';
import { useTheme } from '@/contexts/ThemeContext';
import { getThemeColors } from '@/lib/theme';

interface DashboardChartsProps {
  projects: Project[];
}

const COLORS = ['#10b981', '#f59e0b', '#6b7280'];

const getStatusKey = (status: string): 'Completed' | 'In Progress' | 'Pending' => {
  if (status.includes('مكتمل') || status === 'Completed') return 'Completed';
  if (status.includes('قيد التنفيذ') || status === 'In Progress') return 'In Progress';
  return 'Pending';
};

export default function DashboardCharts({ projects }: DashboardChartsProps) {
  const { t, locale } = useI18n();
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const colors = getThemeColors(isDark);

  const statusData = [
    { 
      name: t('dashboard.completed'), 
      value: projects.filter(p => getStatusKey(p.status) === 'Completed').length 
    },
    { 
      name: t('dashboard.inProgress'), 
      value: projects.filter(p => getStatusKey(p.status) === 'In Progress').length 
    },
    { 
      name: t('dashboard.pending'), 
      value: projects.filter(p => getStatusKey(p.status) === 'Pending').length 
    },
  ];

  const typeData = projects.reduce((acc, project) => {
    const existing = acc.find(item => item.name === project.type);
    if (existing) {
      existing.value += 1;
    } else {
      acc.push({ name: project.type, value: 1 });
    }
    return acc;
  }, [] as { name: string; value: number }[]);

  const locationData = projects.reduce((acc, project) => {
    const existing = acc.find(item => item.name === project.location);
    if (existing) {
      existing.value += 1;
    } else {
      acc.push({ name: project.location, value: 1 });
    }
    return acc;
  }, [] as { name: string; value: number }[]);

  const monthData = projects.reduce((acc, project) => {
    const date = new Date(project.date);
    const month = date.toLocaleDateString(locale === 'ar' ? 'ar-SA' : 'en-US', { month: 'short' });
    const existing = acc.find(item => item.name === month);
    if (existing) {
      existing.value += 1;
    } else {
      acc.push({ name: month, value: 1 });
    }
    return acc;
  }, [] as { name: string; value: number }[]);

  const chartTextColor = colors.text.secondary;
  const gridColor = colors.border.primary;
  const tooltipBg = isDark ? 'rgba(0, 0, 0, 0.95)' : 'rgba(255, 255, 255, 0.95)';
  const tooltipBorder = colors.border.primary;
  const tooltipText = colors.text.primary;

  const renderCustomLabel = (entry: any) => {
    const { cx, cy, midAngle, innerRadius, outerRadius, name, percent } = entry;
    const RADIAN = Math.PI / 180;
    const radius = outerRadius + 30;
    const x = cx + radius * Math.cos(-midAngle * RADIAN);
    const y = cy + radius * Math.sin(-midAngle * RADIAN);

    return (
      <text 
        x={x} 
        y={y} 
        fill={chartTextColor}
        textAnchor={x > cx ? 'start' : 'end'} 
        dominantBaseline="central"
        fontSize={12}
        fontWeight={500}
      >
        {`${name} ${((percent || 0) * 100).toFixed(0)}%`}
      </text>
    );
  };

  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      return (
        <div
          style={{
            backgroundColor: tooltipBg,
            border: `1px solid ${tooltipBorder}`,
            borderRadius: '8px',
            padding: '8px 12px',
            color: tooltipText,
          }}
        >
          <p style={{ margin: 0, fontWeight: 600 }}>
            {`${payload[0].name}: ${payload[0].value}`}
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
      <div 
        className="rounded-xl shadow-lg border p-6"
        style={{
          backgroundColor: colors.card.background,
          borderColor: colors.card.border,
        }}
      >
        <h3 
          className="text-lg font-semibold mb-4"
          style={{ color: colors.text.primary }}
        >
          {t('dashboard.statusDistribution')}
        </h3>
        <ResponsiveContainer width="100%" height={300}>
          <PieChart>
            <Pie
              data={statusData}
              cx="50%"
              cy="50%"
              labelLine={true}
              label={renderCustomLabel}
              outerRadius={70}
              fill="#8884d8"
              dataKey="value"
            >
              {statusData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip content={<CustomTooltip />} />
          </PieChart>
        </ResponsiveContainer>
      </div>

      <div 
        className="rounded-xl shadow-lg border p-6"
        style={{
          backgroundColor: colors.card.background,
          borderColor: colors.card.border,
        }}
      >
        <h3 
          className="text-lg font-semibold mb-4"
          style={{ color: colors.text.primary }}
        >
          {t('dashboard.projectsByType')}
        </h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={typeData} margin={{ left: locale === 'ar' ? -10 : 0, right: 20, top: 20, bottom: 60 }}>
            <CartesianGrid strokeDasharray="3 3" stroke={gridColor} />
            <XAxis 
              dataKey="name" 
              stroke={chartTextColor}
              angle={-45}
              textAnchor="end"
              height={80}
              dy={locale === 'ar' ? 15 : 10}
              tick={{ fill: chartTextColor, fontSize: 12 }}
            />
            <YAxis 
              stroke={chartTextColor} 
              tick={{ fill: chartTextColor }}
              width={locale === 'ar' ? 50 : 40}
              dx={locale === 'ar' ? -5 : 0}
            />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: tooltipBg,
                border: `1px solid ${tooltipBorder}`,
                borderRadius: '8px',
                color: tooltipText,
              }}
            />
            <Bar dataKey="value" fill="#3b82f6" radius={[8, 8, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div 
        className="rounded-xl shadow-lg border p-6"
        style={{
          backgroundColor: colors.card.background,
          borderColor: colors.card.border,
        }}
      >
        <h3 
          className="text-lg font-semibold mb-4"
          style={{ color: colors.text.primary }}
        >
          {t('dashboard.projectsByLocation')}
        </h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={locationData}>
            <CartesianGrid strokeDasharray="3 3" stroke={gridColor} />
            <XAxis dataKey="name" stroke={chartTextColor} tick={{ fill: chartTextColor }} />
            <YAxis stroke={chartTextColor} tick={{ fill: chartTextColor }} />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: tooltipBg,
                border: `1px solid ${tooltipBorder}`,
                borderRadius: '8px',
                color: tooltipText,
              }}
            />
            <Bar dataKey="value" fill="#10b981" radius={[8, 8, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div 
        className="rounded-xl shadow-lg border p-6"
        style={{
          backgroundColor: colors.card.background,
          borderColor: colors.card.border,
        }}
      >
        <h3 
          className="text-lg font-semibold mb-4"
          style={{ color: colors.text.primary }}
        >
          {t('dashboard.projectsTimeline')}
        </h3>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={monthData}>
            <CartesianGrid strokeDasharray="3 3" stroke={gridColor} />
            <XAxis dataKey="name" stroke={chartTextColor} tick={{ fill: chartTextColor }} />
            <YAxis stroke={chartTextColor} tick={{ fill: chartTextColor }} />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: tooltipBg,
                border: `1px solid ${tooltipBorder}`,
                borderRadius: '8px',
                color: tooltipText,
              }}
            />
            <Line 
              type="monotone" 
              dataKey="value" 
              stroke="#8b5cf6" 
              strokeWidth={3}
              dot={{ fill: '#8b5cf6', r: 6 }}
              activeDot={{ r: 8 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
