export type UserRole = 'patient' | 'doctor' | 'admin';

export interface UserProfile {
  uid: string;
  email: string;
  displayName: string;
  role: UserRole;
  phoneNumber?: string;
  bloodGroup?: string;
  age?: number;
  gender?: string;
  createdAt: string;
}

export interface Doctor {
  id: string;
  name: string;
  specialty: string;
  department: string;
  experience: number;
  bio: string;
  imageUrl: string;
  availability: {
    [day: string]: string[]; // e.g., "Monday": ["09:00", "10:00"]
  };
  rating: number;
}

export interface Department {
  id: string;
  name: string;
  description: string;
  icon: string;
}

export type AppointmentStatus = 'pending' | 'confirmed' | 'cancelled' | 'completed';

export interface Appointment {
  id: string;
  patientId: string;
  doctorId: string;
  doctorName: string;
  specialty: string;
  date: string; // YYYY-MM-DD
  time: string; // HH:mm
  status: AppointmentStatus;
  reason: string;
  createdAt: string;
}

export interface MedicalReport {
  id: string;
  patientId: string;
  title: string;
  description: string;
  fileUrl: string;
  date: string;
  category: string;
}
