import { Doctor, Department } from '../types';

export const mockDepartments: Department[] = [
  { id: 'cardiology', name: 'Cardiology', description: 'Expert care for your heart.', icon: 'HeartPulse' },
  { id: 'neurology', name: 'Neurology', description: 'Comprehensive brain and nervous system care.', icon: 'Brain' },
  { id: 'orthopedics', name: 'Orthopedics', description: 'Specialized care for bones and joints.', icon: 'Bone' },
  { id: 'pediatrics', name: 'Pediatrics', description: 'Compassionate care for your little ones.', icon: 'Baby' },
  { id: 'dermatology', name: 'Dermatology', description: 'Expert skin care and treatments.', icon: 'Sparkles' },
  { id: 'dentistry', name: 'Dentistry', description: 'Complete dental health and aesthetics.', icon: 'Stethoscope' },
];

export const mockDoctors: Doctor[] = [
  {
    id: 'dr-smith',
    name: 'Dr. Sarah Smith',
    specialty: 'Cardiologist',
    department: 'cardiology',
    experience: 12,
    bio: 'Specialist in interventional cardiology and heart failure management.',
    imageUrl: 'https://images.unsplash.com/photo-1559839734-2b71f153678e?auto=format&fit=crop&q=80&w=200&h=200',
    availability: { 'Monday': ['09:00', '10:00', '11:00'], 'Wednesday': ['14:00', '15:00', '16:00'] },
    rating: 4.8
  },
  {
    id: 'dr-johnson',
    name: 'Dr. Michael Johnson',
    specialty: 'Neurologist',
    department: 'neurology',
    experience: 8,
    bio: 'Expert in treating migraines, epilepsy, and neurodegenerative disorders.',
    imageUrl: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&q=80&w=200&h=200',
    availability: { 'Tuesday': ['10:00', '11:00', '12:00'], 'Thursday': ['09:00', '10:00', '11:00'] },
    rating: 4.9
  },
  {
    id: 'dr-lee',
    name: 'Dr. Emily Lee',
    specialty: 'Pediatrician',
    department: 'pediatrics',
    experience: 15,
    bio: 'Dedicated to providing the best pediatric care for children of all ages.',
    imageUrl: 'https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&q=80&w=200&h=200',
    availability: { 'Monday': ['08:00', '09:00', '10:00'], 'Friday': ['09:00', '10:00', '11:00'] },
    rating: 5.0
  }
];
