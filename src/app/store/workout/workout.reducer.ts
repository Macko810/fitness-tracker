import { createReducer, on } from '@ngrx/store';
import { WorkoutState, initialWorkoutState } from './workout.state';
import * as WorkoutActions from './workout.actions';

export const workoutReducer = createReducer(
  initialWorkoutState,
  on(WorkoutActions.loadWorkouts, state => ({ ...state, loading: true })),
  on(WorkoutActions.loadWorkoutsSuccess, (state, { workouts }) => ({
    ...state,
    items: workouts,
    loading: false,
    error: null
  })),
  on(WorkoutActions.loadWorkoutsFailure, (state, { error }) => ({
    ...state,
    loading: false,
    error
  })),
  on(WorkoutActions.addWorkoutSuccess, (state, { workout }) => ({
    ...state,
    items: [...state.items, workout]
  })),
  on(WorkoutActions.updateWorkoutSuccess, (state, { workout }) => ({
    ...state,
    items: state.items.map(w => w.id === workout.id ? workout : w),
    selectedWorkout: state.selectedWorkout?.id === workout.id ? workout : state.selectedWorkout
  })),
  on(WorkoutActions.deleteWorkoutSuccess, (state, { id }) => ({
    ...state,
    items: state.items.filter(w => w.id !== id),
    selectedWorkout: state.selectedWorkout?.id === id ? null : state.selectedWorkout
  })),
  on(WorkoutActions.selectWorkout, (state, { id }) => ({
    ...state,
    selectedWorkout: state.items.find(w => w.id === id) || null
  }))
);
