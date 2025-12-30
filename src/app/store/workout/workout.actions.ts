import { createAction, props } from '@ngrx/store';
import { Workout } from '../../models/workout.model';

export const loadWorkouts = createAction('[Workout] Load Workouts');
export const loadWorkoutsSuccess = createAction(
  '[Workout] Load Workouts Success',
  props<{ workouts: Workout[] }>()
);
export const loadWorkoutsFailure = createAction(
  '[Workout] Load Workouts Failure',
  props<{ error: string }>()
);

export const addWorkout = createAction(
  '[Workout] Add Workout',
  props<{ workout: Workout }>()
);
export const addWorkoutSuccess = createAction(
  '[Workout] Add Workout Success',
  props<{ workout: Workout }>()
);

export const updateWorkout = createAction(
  '[Workout] Update Workout',
  props<{ id: string; workout: Partial<Workout> }>()
);
export const updateWorkoutSuccess = createAction(
  '[Workout] Update Workout Success',
  props<{ workout: Workout }>()
);

export const deleteWorkout = createAction(
  '[Workout] Delete Workout',
  props<{ id: string }>()
);
export const deleteWorkoutSuccess = createAction(
  '[Workout] Delete Workout Success',
  props<{ id: string }>()
);

export const selectWorkout = createAction(
  '[Workout] Select Workout',
  props<{ id: string }>()
);
