import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { Workout } from '../models/workout.model';

@Injectable({
  providedIn: 'root'
})
export class WorkoutService {
  private workouts = new BehaviorSubject<Workout[]>([]);
  public workouts$ = this.workouts.asObservable();

  constructor() {
    this.loadWorkouts();
  }

  loadWorkouts(): void {
    const stored = localStorage.getItem('workouts');
    if (stored) {
      this.workouts.next(JSON.parse(stored));
    }
  }

  addWorkout(workout: Workout): void {
    workout.id = Date.now().toString();
    workout.createdAt = new Date();
    workout.synced = false;
    const current = this.workouts.value;
    this.workouts.next([...current, workout]);
    this.saveToLocalStorage();
  }

  updateWorkout(id: string, workout: Partial<Workout>): void {
    const current = this.workouts.value;
    const index = current.findIndex(w => w.id === id);
    if (index > -1) {
      current[index] = { ...current[index], ...workout, updatedAt: new Date() };
      this.workouts.next([...current]);
      this.saveToLocalStorage();
    }
  }

  deleteWorkout(id: string): void {
    const current = this.workouts.value.filter(w => w.id !== id);
    this.workouts.next(current);
    this.saveToLocalStorage();
  }

  getWorkout(id: string): Workout | undefined {
    return this.workouts.value.find(w => w.id === id);
  }

  getWorkoutsByDateRange(startDate: Date, endDate: Date): Workout[] {
    return this.workouts.value.filter(w => {
      const wDate = new Date(w.date);
      return wDate >= startDate && wDate <= endDate;
    });
  }

  getUnsyncedWorkouts(): Workout[] {
    return this.workouts.value.filter(w => !w.synced);
  }

  markAsSynced(id: string): void {
    this.updateWorkout(id, { synced: true });
  }

  private saveToLocalStorage(): void {
    localStorage.setItem('workouts', JSON.stringify(this.workouts.value));
  }
}
