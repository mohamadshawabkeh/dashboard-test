import type { Project, User } from './types';
import { getTranslation, type Locale } from './i18n';

export const mockUsers: User[] = [
  {
    email: 'test1@test.com',
    password: 'password123',
    companyName: 'Demo Construction Ltd',
    licenseNumber: 'LIC12345',
    location: 'London',
    categories: ['Carpentry', 'Painting'],
    contactName: 'John Doe',
  },
  {
    email: 'test2@test.com',
    password: 'password123',
    companyName: 'Test Builders Inc',
    licenseNumber: 'LIC67890',
    location: 'Manchester',
    categories: ['Electrical', 'Plumbing'],
    contactName: 'Jane Smith',
  },
];

const projectTypeTranslations: Record<string, Record<Locale, string>> = {
  'Carpentry': { en: 'Carpentry', ar: 'نجارة' },
  'Painting': { en: 'Painting', ar: 'دهان' },
  'Electrical': { en: 'Electrical', ar: 'كهرباء' },
  'Plumbing': { en: 'Plumbing', ar: 'سباكة' },
  'HVAC': { en: 'HVAC', ar: 'تدفئة وتبريد' },
  'Flooring': { en: 'Flooring', ar: 'أرضيات' },
  'Roofing': { en: 'Roofing', ar: 'أسقف' },
  'Landscaping': { en: 'Landscaping', ar: 'تنسيق حدائق' },
};

const statusTranslations: Record<string, Record<Locale, string>> = {
  'Completed': { en: 'Completed', ar: 'مكتمل' },
  'In Progress': { en: 'In Progress', ar: 'قيد التنفيذ' },
  'Pending': { en: 'Pending', ar: 'معلق' },
};

const locationTranslations: Record<string, Record<Locale, string>> = {
  'Riyadh': { en: 'Riyadh', ar: 'الرياض' },
  'Jeddah': { en: 'Jeddah', ar: 'جدة' },
  'Dammam': { en: 'Dammam', ar: 'الدمام' },
  'Mecca': { en: 'Mecca', ar: 'مكة' },
  'Medina': { en: 'Medina', ar: 'المدينة' },
  'Amman': { en: 'Amman', ar: 'عمان' },
  'Irbid': { en: 'Irbid', ar: 'إربد' },
  'Zarqa': { en: 'Zarqa', ar: 'الزرقاء' },
};

export const getProjectType = (type: string, locale: Locale = 'en'): string => {
  return projectTypeTranslations[type]?.[locale] || type;
};

export const getStatus = (status: string, locale: Locale = 'en'): string => {
  return statusTranslations[status]?.[locale] || status;
};

export const getLocation = (location: string, locale: Locale = 'en'): string => {
  return locationTranslations[location]?.[locale] || location;
};

interface RawProject {
  id: number;
  typeKey: string;
  statusKey: string;
  locationKey: string;
  date: string;
}

const rawProjects: RawProject[] = [
  {
    id: 1,
    typeKey: 'Carpentry',
    statusKey: 'Completed',
    locationKey: 'Riyadh',
    date: '2025-01-15',
  },
  {
    id: 2,
    typeKey: 'Carpentry',
    statusKey: 'In Progress',
    locationKey: 'Jeddah',
    date: '2025-02-20',
  },
  {
    id: 3,
    typeKey: 'Carpentry',
    statusKey: 'Pending',
    locationKey: 'Amman',
    date: '2025-03-10',
  },
  {
    id: 4,
    typeKey: 'Painting',
    statusKey: 'Completed',
    locationKey: 'Dammam',
    date: '2025-04-05',
  },
  {
    id: 5,
    typeKey: 'Painting',
    statusKey: 'Completed',
    locationKey: 'Riyadh',
    date: '2025-05-12',
  },
  {
    id: 6,
    typeKey: 'Painting',
    statusKey: 'In Progress',
    locationKey: 'Amman',
    date: '2025-06-18',
  },
  {
    id: 7,
    typeKey: 'Painting',
    statusKey: 'Pending',
    locationKey: 'Irbid',
    date: '2025-07-22',
  },
  {
    id: 8,
    typeKey: 'Electrical',
    statusKey: 'Completed',
    locationKey: 'Mecca',
    date: '2025-08-08',
  },
  {
    id: 9,
    typeKey: 'Electrical',
    statusKey: 'Completed',
    locationKey: 'Jeddah',
    date: '2025-09-14',
  },
  {
    id: 10,
    typeKey: 'Electrical',
    statusKey: 'In Progress',
    locationKey: 'Zarqa',
    date: '2025-10-25',
  },
  {
    id: 11,
    typeKey: 'Electrical',
    statusKey: 'In Progress',
    locationKey: 'Riyadh',
    date: '2025-11-30',
  },
  {
    id: 12,
    typeKey: 'Electrical',
    statusKey: 'Pending',
    locationKey: 'Medina',
    date: '2025-12-05',
  },
  {
    id: 13,
    typeKey: 'Plumbing',
    statusKey: 'Completed',
    locationKey: 'Amman',
    date: '2026-01-10',
  },
  {
    id: 14,
    typeKey: 'Plumbing',
    statusKey: 'In Progress',
    locationKey: 'Dammam',
    date: '2026-02-15',
  },
  {
    id: 15,
    typeKey: 'HVAC',
    statusKey: 'Completed',
    locationKey: 'Riyadh',
    date: '2026-03-20',
  },
  {
    id: 16,
    typeKey: 'HVAC',
    statusKey: 'Completed',
    locationKey: 'Jeddah',
    date: '2026-04-18',
  },
  {
    id: 17,
    typeKey: 'Flooring',
    statusKey: 'In Progress',
    locationKey: 'Mecca',
    date: '2026-05-22',
  },
  {
    id: 18,
    typeKey: 'Roofing',
    statusKey: 'Pending',
    locationKey: 'Irbid',
    date: '2026-06-28',
  },
  {
    id: 19,
    typeKey: 'Landscaping',
    statusKey: 'Completed',
    locationKey: 'Zarqa',
    date: '2026-07-05',
  },
  {
    id: 20,
    typeKey: 'Landscaping',
    statusKey: 'In Progress',
    locationKey: 'Medina',
    date: '2026-08-12',
  },
  {
    id: 21,
    typeKey: 'Landscaping',
    statusKey: 'Pending',
    locationKey: 'Dammam',
    date: '2026-09-15',
  },
];

export const getMockProjects = async (locale: Locale = 'en'): Promise<Project[]> => {
  await new Promise(resolve => setTimeout(resolve, 500));
  
  return rawProjects.map(project => ({
    id: project.id,
    type: getProjectType(project.typeKey, locale),
    status: getStatus(project.statusKey, locale) as Project['status'],
    location: getLocation(project.locationKey, locale),
    date: project.date,
  }));
};
