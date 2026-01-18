export type Locale = 'en' | 'ar';

export const defaultLocale: Locale = 'en';

export const translations = {
  en: {
    common: {
      welcome: 'Welcome',
      logout: 'Logout',
      login: 'Sign In',
      signup: 'Sign Up',
      submit: 'Submit',
      previous: 'Previous',
      next: 'Next',
      back: 'Back',
      loading: 'Loading...',
      error: 'Error',
      retry: 'Retry',
    },
    auth: {
      welcomeBack: 'Welcome Back',
      signIn: 'Sign in to your supplier account',
      email: 'Email',
      password: 'Password',
      enterEmail: 'Enter your email',
      enterPassword: 'Enter your password',
      dontHaveAccount: "Don't have an account?",
      alreadyHaveAccount: 'Already have an account?',
      supplierOnboarding: 'Supplier Onboarding',
      completeForm: 'Complete the form below to register your company and start working with Revie',
      backToLogin: 'Back to Login',
    },
    signup: {
      step1: 'Company Details',
      step2: 'Service Categories',
      step3: 'Contact Information',
      companyName: 'Company Name',
      licenseNumber: 'License Number',
      location: 'Location',
      selectCategories: 'Select Service Categories',
      contactName: 'Contact Name',
      enterCompanyName: 'Enter your company name',
      enterLicenseNumber: 'Enter your license number',
      enterLocation: 'Enter your location',
      enterContactName: 'Enter contact name',
      step: 'Step',
      of: 'of',
    },
    dashboard: {
      title: 'Supplier Dashboard',
      subtitle: 'Comprehensive overview of your projects and performance metrics',
      totalProjects: 'Total Projects',
      completed: 'Completed',
      inProgress: 'In Progress',
      pending: 'Pending',
      completionRate: 'Completion Rate',
      allProjects: 'All Projects',
      viewProjects: 'View and manage all your project details',
      statusDistribution: 'Project Status Distribution',
      projectsByType: 'Projects by Type',
      projectsByLocation: 'Projects by Location',
      projectsTimeline: 'Projects Timeline',
      loadingProjects: 'Loading projects...',
      dashboardError: 'Dashboard Error',
      failedToLoad: 'Failed to load data. Please try again.',
      reloadData: 'Reload Data',
      location: 'Location',
      date: 'Date',
      filterByStatus: 'Filter by Status',
      allStatuses: 'All Statuses',
      filterByLocation: 'Filter by Location',
      allLocations: 'All Locations',
      sortByDate: 'Sort by Date',
      newestFirst: 'Newest to Oldest',
      oldestFirst: 'Oldest to Newest',
      gridView: 'Grid View',
      listView: 'List View',
      tableView: 'Table View',
      type: 'Type',
      status: 'Status',
      noProjectsFound: 'No projects found',
    },
    validation: {
      required: 'This field is required',
      emailInvalid: 'Invalid email address',
      minLength: (min: number) => `Must be at least ${min} characters`,
      companyNameMin: 'Company name must be at least 2 characters',
      licenseNumberMin: 'License number must be at least 5 characters',
      locationMin: 'Location must be at least 2 characters',
      contactNameMin: 'Contact name must be at least 2 characters',
      passwordMin: 'Password must be at least 8 characters',
      passwordRequired: 'Password is required',
      selectOneCategory: 'Select at least one category',
    },
  },
  ar: {
    common: {
      welcome: 'مرحباً',
      logout: 'تسجيل الخروج',
      login: 'تسجيل الدخول',
      signup: 'إنشاء حساب',
      submit: 'إرسال',
      previous: 'السابق',
      next: 'التالي',
      back: 'رجوع',
      loading: 'جاري التحميل...',
      error: 'خطأ',
      retry: 'إعادة المحاولة',
    },
    auth: {
      welcomeBack: 'مرحباً بعودتك',
      signIn: 'قم بتسجيل الدخول إلى حساب المورد الخاص بك',
      email: 'البريد الإلكتروني',
      password: 'كلمة المرور',
      enterEmail: 'أدخل بريدك الإلكتروني',
      enterPassword: 'أدخل كلمة المرور',
      dontHaveAccount: 'ليس لديك حساب؟',
      alreadyHaveAccount: 'لديك حساب بالفعل؟',
      supplierOnboarding: 'تسجيل الموردين',
      completeForm: 'أكمل النموذج أدناه لتسجيل شركتك والبدء في العمل مع Revie',
      backToLogin: 'العودة لتسجيل الدخول',
    },
    signup: {
      step1: 'تفاصيل الشركة',
      step2: 'فئات الخدمات',
      step3: 'معلومات الاتصال',
      companyName: 'اسم الشركة',
      licenseNumber: 'رقم الترخيص',
      location: 'الموقع',
      selectCategories: 'اختر فئات الخدمات',
      contactName: 'اسم جهة الاتصال',
      enterCompanyName: 'أدخل اسم الشركة',
      enterLicenseNumber: 'أدخل رقم الترخيص',
      enterLocation: 'أدخل الموقع',
      enterContactName: 'أدخل اسم جهة الاتصال',
      step: 'الخطوة',
      of: 'من',
    },
    dashboard: {
      title: 'لوحة تحكم المورد',
      subtitle: 'نظرة شاملة على مشاريعك ومقاييس الأداء',
      totalProjects: 'إجمالي المشاريع',
      completed: 'مكتمل',
      inProgress: 'قيد التنفيذ',
      pending: 'معلق',
      completionRate: 'معدل الإتمام',
      allProjects: 'جميع المشاريع',
      viewProjects: 'عرض وإدارة جميع تفاصيل مشاريعك',
      statusDistribution: 'توزيع حالة المشروع',
      projectsByType: 'المشاريع حسب النوع',
      projectsByLocation: 'المشاريع حسب الموقع',
      projectsTimeline: 'الجدول الزمني للمشاريع',
      loadingProjects: 'جاري تحميل المشاريع...',
      dashboardError: 'خطأ في لوحة التحكم',
      failedToLoad: 'فشل تحميل البيانات. يرجى المحاولة مرة أخرى.',
      reloadData: 'إعادة تحميل البيانات',
      location: 'الموقع',
      date: 'التاريخ',
      filterByStatus: 'تصفية حسب الحالة',
      allStatuses: 'جميع الحالات',
      filterByLocation: 'تصفية حسب المدينة',
      allLocations: 'جميع المدن',
      sortByDate: 'ترتيب حسب التاريخ',
      newestFirst: 'الأحدث إلى الأقدم',
      oldestFirst: 'الأقدم إلى الأحدث',
      gridView: 'عرض الشبكة',
      listView: 'عرض القائمة',
      tableView: 'عرض الجدول',
      type: 'النوع',
      status: 'الحالة',
      noProjectsFound: 'لم يتم العثور على مشاريع',
    },
    validation: {
      required: 'هذا الحقل مطلوب',
      emailInvalid: 'عنوان بريد إلكتروني غير صالح',
      minLength: (min: number) => `يجب أن يكون على الأقل ${min} أحرف`,
      companyNameMin: 'يجب أن يكون اسم الشركة على الأقل حرفين',
      licenseNumberMin: 'يجب أن يكون رقم الترخيص على الأقل 5 أحرف',
      locationMin: 'يجب أن يكون الموقع على الأقل حرفين',
      contactNameMin: 'يجب أن يكون اسم جهة الاتصال على الأقل حرفين',
      passwordMin: 'يجب أن تكون كلمة المرور على الأقل 8 أحرف',
      passwordRequired: 'كلمة المرور مطلوبة',
      selectOneCategory: 'اختر فئة واحدة على الأقل',
    },
  },
};

export type TranslationKey = keyof typeof translations.en;

export function getTranslation(locale: Locale, key: string): string {
  const keys = key.split('.');
  let value: any = translations[locale];
  
  for (const k of keys) {
    value = value?.[k];
    if (value === undefined) {
      let fallbackValue: any = translations[defaultLocale];
      for (const fallbackK of keys) {
        fallbackValue = fallbackValue?.[fallbackK];
        if (fallbackValue === undefined) {
          return key;
        }
      }
      return typeof fallbackValue === 'function' ? fallbackValue(2) : (fallbackValue || key);
    }
  }
  
  return typeof value === 'function' ? value(2) : (value || key);
}
