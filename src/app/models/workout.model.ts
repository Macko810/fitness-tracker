export interface Workout {
  id?: string;
  date: Date;
  time?: string; // Time in HH:mm format
  type: 'cardio' | 'strength' | 'flexibility' | 'sports';
  name: string;
  duration: number; // in minutes
  calories?: number;
  exercises?: Exercise[];
  notes?: string;
  userId?: string;
  synced?: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface Exercise {
  id?: string;
  name: string;
  sets: number;
  reps: number;
  weight?: number; // in kg or lbs
  notes?: string;
}

export interface Goal {
  id?: string;
  title: string;
  description: string;
  type: 'distance' | 'duration' | 'frequency' | 'weight' | 'reps';
  targetValue: number;
  currentValue: number;
  unit: string;
  deadline?: Date;
  progress: number; // 0-100
  userId?: string;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface UserProfile {
  id?: string;
  name: string;
  email: string;
  age?: number;
  weight?: number;
  height?: number;
  units: 'metric' | 'imperial';
  theme: 'light' | 'dark';
  avatar?: string;
}
