import { createFeatureSelector, createSelector } from '@ngrx/store';
import { WorkoutState } from './workout.state';

export const selectWorkoutState = createFeatureSelector<WorkoutState>('workout');

export const selectAllWorkouts = createSelector(
  selectWorkoutState,
  (state: WorkoutState) => state.items
);

export const selectWorkoutLoading = createSelector(
  selectWorkoutState,
  (state: WorkoutState) => state.loading
);

export const selectWorkoutError = createSelector(
  selectWorkoutState,
  (state: WorkoutState) => state.error
);

export const selectSelectedWorkout = createSelector(
  selectWorkoutState,
  (state: WorkoutState) => state.selectedWorkout
);

export const selectWorkoutStats = createSelector(
  selectAllWorkouts,
  (workouts) => ({
    totalWorkouts: workouts.length,
    totalDuration: workouts.reduce((sum, w) => sum + w.duration, 0),
    totalCalories: workouts.reduce((sum, w) => sum + (w.calories || 0), 0),
    byType: workouts.reduce((acc, w) => {
      acc[w.type] = (acc[w.type] || 0) + 1;
      return acc;
    }, {} as Record<string, number>)
  })
);
