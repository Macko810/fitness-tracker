import { Workout } from '../../models/workout.model';

export interface WorkoutState {
  items: Workout[];
  loading: boolean;
  error: string | null;
  selectedWorkout: Workout | null;
}

export const initialWorkoutState: WorkoutState = {
  items: [],
  loading: false,
  error: null,
  selectedWorkout: null
};
