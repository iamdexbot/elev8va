// ============================================================
// ELEV8 VA - Type Definitions
// ============================================================

export type UserRole = "client" | "admin";
export type ServiceType = "image_to_video" | "virtual_assistant";
export type RequestStatus = "pending" | "in_progress" | "completed" | "cancelled";

// ---- Database Types ----

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar_url?: string;
  created_at: string;
}

export interface ServiceRequest {
  id: string;
  user_id: string;
  service_type: ServiceType;
  property_name: string;
  status: RequestStatus;
  notes?: string;
  created_at: string;
  updated_at?: string;
  user?: User;
}

export interface DeliveredFile {
  id: string;
  request_id: string;
  file_name: string;
  file_url: string;
  file_size?: number;
  file_type?: string;
  created_at: string;
}

export interface Notification {
  id: string;
  user_id: string;
  message: string;
  title?: string;
  read_status: boolean;
  created_at: string;
}

// ---- Form Types ----

export interface ContactFormData {
  name: string;
  email: string;
  phone: string;
  message: string;
}

export interface ServiceRequestFormData {
  property_name: string;
  service_type: ServiceType;
  notes?: string;
  images?: File[];
}

export interface LoginFormData {
  email: string;
  password: string;
}

export interface RegisterFormData {
  name: string;
  email: string;
  password: string;
  confirm_password: string;
}

// ---- UI Types ----

export interface NavItem {
  label: string;
  href: string;
  children?: NavItem[];
}

export interface ServiceFeature {
  icon: string;
  title: string;
  description: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company?: string;
  avatar?: string;
  rating: number;
  content: string;
  location?: string;
}

export interface DashboardStat {
  label: string;
  value: string | number;
  change?: string;
  trend?: "up" | "down" | "neutral";
  icon?: string;
}
