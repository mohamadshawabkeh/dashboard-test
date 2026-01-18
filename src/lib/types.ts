export type ProjectStatus = 'Completed' | 'In Progress' | 'Pending';

export interface Project {
  id: number;
  type: string;
  status: ProjectStatus;
  location: string;
  date: string;
}

export interface User {
  email: string;
  password: string;
  companyName: string;
  licenseNumber?: string;
  location?: string;
  categories?: string[];
  contactName?: string;
}

export type Category = 
  | 'Carpentry'
  | 'Painting'
  | 'Electrical'
  | 'Plumbing'
  | 'HVAC'
  | 'Flooring'
  | 'Roofing'
  | 'Landscaping';
