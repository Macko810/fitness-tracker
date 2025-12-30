import { Injectable } from '@angular/core';
import { Workout } from '../models/workout.model';
import { WorkoutService } from './workout';

@Injectable({
  providedIn: 'root'
})
export class OfflineSyncService {
  private isOnline = navigator.onLine;

  constructor(private workoutService: WorkoutService) {
    window.addEventListener('online', () => this.onOnline());
    window.addEventListener('offline', () => this.onOffline());
  }

  private onOnline(): void {
    this.isOnline = true;
    this.syncData();
  }

  private onOffline(): void {
    this.isOnline = false;
  }

  isConnected(): boolean {
    return this.isOnline;
  }

  async syncData(): Promise<void> {
    if (!this.isOnline) {
      return;
    }

    const unsyncedWorkouts = this.workoutService.getUnsyncedWorkouts();
    
    for (const workout of unsyncedWorkouts) {
      try {
        // Mock sync to backend (Firebase/Supabase)
        // In production: await this.http.post('/api/workouts', workout).toPromise();
        await this.mockApiCall(workout);
        this.workoutService.markAsSynced(workout.id!);
      } catch (error) {
        console.error('Sync failed for workout:', workout.id, error);
      }
    }
  }

  private mockApiCall(workout: Workout): Promise<void> {
    return new Promise(resolve => {
      setTimeout(() => {
        console.log('Synced workout:', workout.id);
        resolve();
      }, 500);
    });
  }
}
