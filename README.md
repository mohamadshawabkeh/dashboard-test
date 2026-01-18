# Revie - Supplier Onboarding & Dashboard

A complete supplier onboarding and dashboard system for reviespaces.com built with Next.js App Router, TypeScript, React Hook Form, and Zod validation.

## 🧪 Test Credentials

For testing the application, use these mock credentials:

**User 1:**
- **Email:** `test1@test.com`
- **Password:** `password123`

**User 2:**
- **Email:** `test2@test.com`
- **Password:** `password123`

Or create a new account through the signup flow.

---

## 📋 Overview

This application provides a complete supplier management system featuring:
- **Multi-step signup form** for supplier registration with real-time validation
- **Secure authentication flow** with cookie-based session management
- **Protected dashboard** displaying supplier projects with advanced filtering and visualization
- **Fully responsive design** optimized for mobile, tablet, and desktop
- **Dark/Light theme** support with system preference detection
- **Internationalization (i18n)** supporting English and Arabic (RTL)
- **Comprehensive error handling** and loading states
- **Data visualization** with interactive charts and statistics

---

## ✨ Features

### Signup Flow
- **Step 1: Company Details**
  - Company name (min 2 characters)
  - License number (min 5 characters)
  - Location (min 2 characters)
  
- **Step 2: Service Categories**
  - Multi-select from 8 available categories:
    - Carpentry, Painting, Electrical, Plumbing
    - HVAC, Flooring, Roofing, Landscaping
  - At least one category required
  
- **Step 3: Contact Information**
  - Contact name (min 2 characters)
  - Email (valid email format)
  - Password (min 8 characters)
  
- **Form Features:**
  - Real-time validation with clear error messages
  - Progress indicator showing current step
  - Step-by-step navigation with validation
  - Error messages only appear after user interaction
  - Form state management with React Hook Form

### Authentication
- Secure mock authentication using httpOnly cookies
- Login and signup with comprehensive form validation
- Protected routes via Next.js middleware
- Automatic redirects based on authentication status
- Session persistence across page refreshes

### Dashboard
- **Project Display:**
  - Grid, List, and Table view options
  - 21 mock projects with varied statuses and locations
  - Projects from KSA and Jordan cities
  
- **Filtering & Sorting:**
  - Filter by project status (Completed, In Progress, Pending)
  - Filter by location (dynamic from mock data)
  - Sort by date (Newest to Oldest / Oldest to Newest)
  
- **Data Visualization:**
  - Project status distribution (Pie chart)
  - Projects by type (Bar chart)
  - Projects by location (Bar chart)
  - Projects timeline (Line chart)
  
- **Statistics:**
  - Total projects count
  - Completed projects
  - In Progress projects
  - Pending projects
  - Completion rate percentage
  
- **UI Features:**
  - Responsive grid layout (1 column mobile, 2 tablet, 3 desktop)
  - Loading states during data fetch
  - Error boundary for runtime error handling
  - Smooth animations and transitions
  - Theme-aware color schemes

### Theme System
- **Dark Mode:**
  - Pure black backgrounds (#000000)
  - Purple accents (#581c87, #c084fc)
  - High contrast for readability
  
- **Light Mode:**
  - Clean white backgrounds
  - Blue and purple gradients
  - Professional color scheme
  
- **Features:**
  - System preference detection
  - Manual toggle in navbar
  - Persistent theme selection (localStorage)
  - Smooth theme transitions

### Internationalization (i18n)
- **Supported Languages:**
  - English (LTR)
  - Arabic (RTL)
  
- **Features:**
  - Complete translation coverage
  - Dynamic locale switching
  - RTL layout support
  - Arabic font (Cairo) for better readability
  - Gregorian calendar dates in Arabic locale
  - Persistent language selection (localStorage)

---

## 🛠 Technology Stack

- **Next.js 16.1.3** - App Router with Server Components
- **React 19.2.3** - UI library
- **TypeScript 5** - Type safety
- **React Hook Form 7.71.1** - Form management
- **Zod 4.3.5** - Schema validation
- **Tailwind CSS 4** - Styling
- **Recharts 3.6.0** - Data visualization
- **Lucide React 0.562.0** - Icon library
- **Server Actions** - Form submissions and authentication

---

## 📦 Installation

1. **Clone the repository:**
```bash
git clone <repository-url>
cd mock-test
```

2. **Install dependencies:**
```bash
npm install
```

3. **Run the development server:**
```bash
npm run build
npm start
```

4. **Open in browser:**
```
http://localhost:3000
```

---

## 📁 Project Structure

```
mock-test/
├── app/
│   ├── (auth)/                    # Route group for authentication pages
│   │   ├── login/
│   │   │   └── page.tsx          # Login page
│   │   └── signup/
│   │       └── page.tsx          # Signup page (multi-step form)
│   ├── dashboard/                # Protected dashboard route
│   │   ├── page.tsx              # Dashboard main page
│   │   ├── loading.tsx           # Loading state UI
│   │   └── error.tsx             # Error boundary UI
│   ├── layout.tsx                # Root layout with providers
│   ├── page.tsx                  # Home page (redirects)
│   └── globals.css               # Global styles and animations
├── components/
│   ├── ui/                       # Reusable UI components
│   │   ├── Button.tsx
│   │   ├── Input.tsx
│   │   └── Card.tsx
│   ├── forms/                    # Form components
│   │   ├── MultiStepForm.tsx     # Main form container
│   │   ├── StepOne.tsx           # Company details step
│   │   ├── StepTwo.tsx           # Service categories step
│   │   └── StepThree.tsx         # Contact information step
│   ├── Navbar.tsx                # Navigation bar
│   ├── AuthHeader.tsx            # Auth pages header
│   ├── ProjectCard.tsx           # Individual project card
│   ├── ProjectList.tsx           # Project list with filters
│   ├── DashboardStats.tsx        # Statistics cards
│   └── DashboardCharts.tsx       # Data visualization charts
├── contexts/
│   ├── ThemeContext.tsx          # Theme management
│   └── I18nContext.tsx           # Internationalization
├── lib/
│   ├── types.ts                  # TypeScript type definitions
│   ├── schemas.ts                # Zod validation schemas
│   ├── mock-data.ts              # Mock user and project data
│   ├── auth-utils.ts             # Authentication utilities
│   ├── theme.ts                  # Theme color definitions
│   └── i18n.ts                  # Translation definitions
├── actions/
│   └── auth.ts                   # Server Actions for authentication
├── middleware.ts                 # Route protection middleware
└── package.json
```

---

## 🏗 Architectural Decisions & Trade-offs

### 1. Next.js App Router
**Decision:** Use Next.js 16 App Router with Server Components

**Rationale:**
- Modern standard for Next.js applications
- Provides powerful Server Components for efficient data fetching
- Secure Server Actions for form submissions and authentication
- Built-in loading states and error boundaries
- Automatic code splitting and optimization

**Trade-offs:**
- Steeper learning curve compared to Pages Router
- Requires careful use of "use client" directive for client-side interactivity
- Some patterns differ from traditional React applications

### 2. React Hook Form + Zod
**Decision:** Use React Hook Form for form management with Zod validation

**Rationale:**
- Fastest form library with minimal re-renders
- Type-safe validation with Zod schemas
- Form schema aligns perfectly with TypeScript types
- Centralized validation logic
- Excellent developer experience

**Trade-offs:**
- Adds dependencies (react-hook-form, zod, @hookform/resolvers)
- Zod schemas can become large but centralize validation logic
- Requires understanding of form state management

### 3. Server Actions & Cookies
**Decision:** Use Server Actions with httpOnly cookies for authentication

**Rationale:**
- Secure mock authentication without exposing tokens to client-side JavaScript
- Cookies set directly on server without client-side exposure
- Simple session management
- Automatic cookie handling by browsers

**Trade-offs:**
- Requires understanding of useFormState/useFormStatus for client-side loading states
- Cookie-based auth may not scale for all use cases
- Limited to same-origin requests

### 4. Middleware for Route Protection
**Decision:** Use Next.js middleware to protect routes

**Rationale:**
- Simplest way to implement global authentication guard
- Protects /dashboard route by checking cookie before page renders
- Runs on edge, providing fast response times
- Centralized authentication logic

**Trade-offs:**
- None significant for this use case
- Middleware runs on every request, but cookie check is lightweight

### 5. Context API for Theme & i18n
**Decision:** Use React Context for theme and internationalization

**Rationale:**
- Simple state management for global UI preferences
- No need for external state management library
- Easy to integrate with localStorage for persistence
- Lightweight solution for app-wide settings

**Trade-offs:**
- Context re-renders all consumers on state change
- For this use case, performance impact is negligible
- Could use Zustand or Jotai for more complex state needs

### 6. Inline Styles for Theme Colors
**Decision:** Use inline styles with theme color functions instead of Tailwind dark: classes

**Rationale:**
- More control over theme colors
- Centralized color management in theme.ts
- Easier to maintain consistent color schemes
- Better support for dynamic theme switching

**Trade-offs:**
- Slightly more verbose than Tailwind classes
- Requires passing theme state to components
- But provides better flexibility and maintainability

### 7. Mock Data with i18n Support
**Decision:** Store raw data with translation keys, translate on demand

**Rationale:**
- Single source of truth for data
- Dynamic translation based on locale
- Easy to add new languages
- Maintains data integrity

**Trade-offs:**
- Translation happens at runtime
- Slight performance overhead, but negligible for this use case

---

## 🔑 Key Implementation Details

### Multi-Step Form Flow
1. User progresses through 3 steps with step-specific validation
2. Form state managed by React Hook Form with Zod resolver
3. Validation errors only appear after user interaction (onBlur)
4. Step navigation validates current step before proceeding
5. Final submission triggers Server Action for registration
6. Successful registration sets httpOnly cookie and redirects to dashboard

### Authentication Flow
1. Login/signup validates against mock user data in `lib/mock-data.ts`
2. Server Action checks credentials and sets httpOnly cookie with mock token
3. Middleware intercepts requests checking for auth_token cookie
4. Protected routes redirect to login if unauthenticated
5. Authenticated users accessing login/signup are redirected to dashboard

### Data Fetching
- Dashboard uses Client Component with useEffect for data fetching
- Mock data includes artificial 500ms delay to simulate network
- Loading states handled via loading.tsx component
- Error states handled via error.tsx boundary

### Error Handling
- **Form Validation:** Errors displayed inline with field-level validation
- **Server Actions:** Errors returned and displayed in form
- **Runtime Errors:** Caught by error.tsx boundary with retry option
- **Loading States:** Automatic loading.tsx for Server Components

### Theme System
- Theme state managed in ThemeContext
- Colors defined in `lib/theme.ts` for centralized management
- Dark mode uses pure black (#000000) with purple accents
- Light mode uses white backgrounds with blue/purple gradients
- Theme persisted in localStorage

### Internationalization
- Translations defined in `lib/i18n.ts`
- Locale state managed in I18nContext
- Dynamic translation function `t()` for all text
- RTL support for Arabic with Cairo font
- Locale persisted in localStorage
- HTML lang and dir attributes updated dynamically

---

## 📱 Responsive Design

- **Mobile (< 640px):**
  - Single column layouts
  - Stacked form elements
  - Full-width buttons
  - Compact navigation

- **Tablet (640px - 1024px):**
  - 2-column grids for projects
  - Side-by-side form fields where appropriate
  - Optimized spacing

- **Desktop (> 1024px):**
  - 3-column grids for projects
  - Optimal spacing and padding
  - Full feature set visible

All components use Tailwind CSS responsive utilities (`sm:`, `md:`, `lg:`) for breakpoint management.

---

## 🚀 Deployment

### Vercel (Recommended)

1. Push code to GitHub repository
2. Import project in Vercel dashboard
3. Configure build settings (auto-detected for Next.js)
4. Deploy automatically on every push

**Build Command:** `npm run build`  
**Output Directory:** `.next`

### Netlify

1. Connect GitHub repository
2. Build command: `npm run build`
3. Publish directory: `.next`
4. Deploy from Git or via Netlify CLI

### Environment Variables

No environment variables required for this mock application.

---

## 🧪 Testing

### Manual Testing Scenarios

**Signup Flow:**
1. Navigate to `/signup`
2. Fill Step 1 (Company Details) - try submitting without required fields
3. Proceed to Step 2 - try proceeding without selecting categories
4. Select categories and proceed to Step 3
5. Fill contact information and submit
6. Should redirect to dashboard

**Login Flow:**
1. Navigate to `/login`
2. Use test credentials: `test1@test.com` / `password123`
3. Should redirect to dashboard
4. Try invalid credentials - should show error

**Dashboard:**
1. View projects in grid/list/table views
2. Filter by status (Completed, In Progress, Pending)
3. Filter by location (dynamic from mock data)
4. Sort by date (newest/oldest)
5. Toggle theme (dark/light)
6. Switch language (English/Arabic)
7. Test responsive design on different screen sizes

---

## 📊 Mock Data

### Users
- 2 mock users for testing (see Test Credentials above)

### Projects
- 21 projects total
- Locations: Riyadh, Jeddah, Dammam, Mecca, Medina (KSA) and Amman, Irbid, Zarqa (Jordan)
- Status distribution: 9 Completed, 7 In Progress, 5 Pending
- Date range: 2025-01-15 to 2026-09-15
- Project types: All 8 categories represented

---

## 🎨 Design Features

- **Modern UI:**
  - Gradient backgrounds and buttons
  - Smooth animations and transitions
  - Hover effects and interactive elements
  - Professional color schemes

- **Accessibility:**
  - Semantic HTML
  - ARIA labels where appropriate
  - Keyboard navigation support
  - Focus management

- **Performance:**
  - Code splitting via Next.js
  - Optimized images and assets
  - Efficient re-renders with React Hook Form
  - Memoized calculations with useMemo

---

## 🔮 Future Improvements

- Real backend integration with database
- User profile management
- Project search functionality
- Export project data (CSV/PDF)
- Email verification
- Password reset flow
- Multi-factor authentication
- Project detail views with modal
- Real-time project updates
- Project pagination
- Advanced filtering (date range, multiple statuses)
- Toast notifications system
- Form auto-save functionality
- Password strength indicator
- Success animations

---

## 📝 Notes

- This is a take-home assessment project for Revie
- Authentication is mocked using httpOnly cookies
- All data is stored in memory (no database)
- Project is optimized for demonstration purposes
- Code follows clean architecture principles
- No comments in code (self-documenting code)

---

## 📄 License

This project is part of a take-home assessment for Revie and is not intended for production use.

---

## 👤 Author

Built as part of Revie Software Engineer Take Home Task - Stage 2
