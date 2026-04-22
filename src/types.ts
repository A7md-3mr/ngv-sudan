export type Language = 'ar' | 'en';

export interface User {
  id: number;
  name: string;
  email: string;
  member_id: string;
  password?: string;
  status: 'Pending' | 'Approved' | 'Rejected';
  role: 'Admin' | 'Member' | 'DeptManager' | 'NGVGroup';
  department?: string;
  whatsapp?: string;
  created_at: string;
}

export interface DeptTask {
  id: number;
  department_key: string;
  title: string;
  description: string;
  phones: string[];
  links: string[];
  files: string[];
  assigned_user_id?: number;
  assigned_user_name?: string;
  assigned_at?: string;
  created_at: string;
}

export interface Department {
  id: number;
  name_key: string;
  tasks_ar: string;
  tasks_en: string;
  plans_ar: string;
  plans_en: string;
  values_ar: string;
  values_en: string;
  whatsapp_link: string;
}

export interface Office {
  id: number;
  name_ar: string;
  name_en: string;
  details_ar: string;
  details_en: string;
  whatsapp_link: string;
  status: 'Established' | 'In Progress';
  bank_account?: string;
}

export interface NewsPost {
  id: number;
  user_id: number;
  author_name: string;
  department_name?: string;
  office_name_ar?: string;
  office_name_en?: string;
  title: string;
  content: string;
  media_url?: string;
  media_type: 'image' | 'video' | 'article';
  status: string;
  created_at: string;
}

export interface ContentPage {
  id: number;
  page_key: string;
  content_ar: string;
  content_en: string;
}

export interface AppSettings {
  google_form_link: string;
  auto_approve: string;
  admin_code: string;
  organizations_spreadsheet_id?: string;
  users_spreadsheet_id?: string;
  org_form_link?: string;
}

export interface NGVBankAccount {
  id: number;
  bank_name_ar: string;
  bank_name_en: string;
  account_number: string;
  account_holder: string;
}

export interface Organization {
  id: number;
  name: string;
  sector: string;
  description: string;
  bank_account: string;
  bank_user: string;
  social_links: string;
  financial_followup_link?: string;
  registration_link?: string;
  phone?: string;
  states: string;
  status: 'Pending' | 'Approved' | 'Rejected';
  created_at: string;
}
