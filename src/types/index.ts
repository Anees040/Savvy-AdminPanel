export interface Student {
  id: string;
  studentId: string;
  name: string;
  contact: string;
  gender: 'Male' | 'Female' | 'Other';
  className: string;
  guardianName: string;
  feesStatus: 'paid' | 'unpaid';
  feesAmount?: number;
  notes: string;
  status: 'active' | 'inactive';
  createdAt: Date;
  updatedAt: Date;
}

export interface Class {
  id: string;
  className: string;
  section: string;
  createdAt: Date;
}

export interface Settings {
  schoolName: string;
  campusName: string;
  updatedAt?: Date;
}

export interface DashboardStats {
  activeStudents: number;
  totalRecords: number;
  paidStudents: number;
  unpaidStudents: number;
  totalClasses: number;
}

export interface StudentFormData {
  studentId: string;
  name: string;
  contact: string;
  gender: 'Male' | 'Female' | 'Other' | '';
  className: string;
  guardianName: string;
  feesStatus: 'paid' | 'unpaid';
  feesAmount?: number;
  notes: string;
  status: 'active' | 'inactive';
}

export interface ActivityLog {
  id: string;
  action: string;
  details: string;
  user: string;
  timestamp: Date;
}
