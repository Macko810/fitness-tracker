export interface ExerciseSuggestion {
  id?: string;
  name: string;
  description: string;
  category: 'cardio' | 'strength' | 'flexibility' | 'sports';
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  duration?: number; // in minutes
  targetMuscles?: string[];
  sets?: number;
  reps?: number;
  caloriesBurned?: number; // estimated per session
  instructions?: string[];
  equipment?: string[];
  tips?: string[];
}

export interface SuggestionFilter {
  category?: string;
  difficulty?: string;
  targetMuscle?: string;
}
