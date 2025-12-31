import { Injectable, inject } from '@angular/core';
import { Workout } from '../models/workout.model';
import { WorkoutService } from './workout';
import { 
  Firestore, 
  collection, 
  addDoc,
  updateDoc,
  doc
} from '@angular/fire/firestore';
import { AuthService } from './auth';

@Injectable({
  providedIn: 'root'
})
export class OfflineSyncService {
  private firestore = inject(Firestore);
  private workoutService = inject(WorkoutService);
  private authService = inject(AuthService);
  private isOnline = navigator.onLine;

  constructor() {
    window.addEventListener('online', () => this.onOnline());
    window.addEventListener('offline', () => this.onOffline());
  }

  private onOnline(): void {
    this.isOnline = true;
    console.log('Back online - syncing data...');
    this.syncData();
  }

  private onOffline(): void {
    this.isOnline = false;
    console.log('Offline mode - changes will be saved locally');
  }

  isConnected(): boolean {
    return this.isOnline;
  }

  async syncData(): Promise<void> {
    if (!this.isOnline) {
      console.log('Cannot sync - offline');
      return;
    }

    const userId = this.authService.getCurrentUserId();
    if (!userId) {
      console.log('Cannot sync - user not authenticated');
      return;
    }

    // Get unsynced workouts from LocalStorage
    const unsyncedWorkouts = this.getUnsyncedFromLocalStorage();
    
    for (const workout of unsyncedWorkouts) {
      try {
        if (workout.id && workout.id.startsWith('local_')) {
          // New workout created offline
          const workoutData = { ...workout, userId, synced: true };
          delete workoutData.id; // Remove local ID
          const docRef = await addDoc(collection(this.firestore, 'workouts'), workoutData);
          console.log('Synced new workout:', docRef.id);
        } else if (workout.id) {
          // Updated workout
          await updateDoc(doc(this.firestore, 'workouts', workout.id), {
            ...workout,
            synced: true,
            updatedAt: new Date()
          });
          console.log('Synced updated workout:', workout.id);
        }
      } catch (error) {
        console.error('Sync failed for workout:', workout.id, error);
      }
    }

    this.clearLocalSyncQueue();
  }

  private getUnsyncedFromLocalStorage(): Workout[] {
    const stored = localStorage.getItem('unsyncedWorkouts');
    return stored ? JSON.parse(stored) : [];
  }

  addToSyncQueue(workout: Workout): void {
    const queue = this.getUnsyncedFromLocalStorage();
    queue.push(workout);
    localStorage.setItem('unsyncedWorkouts', JSON.stringify(queue));
  }

  private clearLocalSyncQueue(): void {
    localStorage.removeItem('unsyncedWorkouts');
  }
}
