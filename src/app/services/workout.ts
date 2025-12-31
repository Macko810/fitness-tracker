import { Injectable, inject } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { Workout } from '../models/workout.model';
import { 
  Firestore, 
  collection, 
  addDoc, 
  updateDoc, 
  deleteDoc, 
  doc, 
  query, 
  where, 
  getDocs,
  onSnapshot
} from '@angular/fire/firestore';
import { AuthService } from './auth';

@Injectable({
  providedIn: 'root'
})
export class WorkoutService {
  private firestore = inject(Firestore);
  private authService = inject(AuthService);
  
  private workouts = new BehaviorSubject<Workout[]>([]);
  public workouts$ = this.workouts.asObservable();
  private unsubscribe: (() => void) | null = null;

  constructor() {
    // Subscribe to auth state and load workouts when user logs in
    this.authService.currentUser$.subscribe(user => {
      if (user?.id) {
        this.subscribeToWorkouts(user.id);
      } else {
        // Clean up subscription when user logs out
        if (this.unsubscribe) {
          this.unsubscribe();
          this.unsubscribe = null;
        }
        this.workouts.next([]);
      }
    });
  }

  private subscribeToWorkouts(userId: string): void {
    console.log('Subscribing to workouts for user:', userId);
    
    // Clean up previous subscription if exists
    if (this.unsubscribe) {
      this.unsubscribe();
    }
    
    const workoutsRef = collection(this.firestore, 'workouts');
    const q = query(
      workoutsRef, 
      where('userId', '==', userId)
    );
    
    this.unsubscribe = onSnapshot(q, (snapshot) => {
      console.log('Received workout snapshot, count:', snapshot.size);
      const workouts: Workout[] = [];
      snapshot.forEach((doc) => {
        const data = doc.data();
        console.log('Workout data:', { id: doc.id, ...data });
        workouts.push({ id: doc.id, ...data } as Workout);
      });
      
      // Sort by date in memory (no index needed)
      workouts.sort((a, b) => {
        const dateA = new Date(a.date).getTime();
        const dateB = new Date(b.date).getTime();
        return dateB - dateA; // descending order
      });
      
      console.log('Setting workouts:', workouts);
      this.workouts.next(workouts);
    }, (error) => {
      console.error('Error subscribing to workouts:', error);
    });
  }

  async addWorkout(workout: Workout): Promise<void> {
    try {
      const userId = this.authService.getCurrentUserId();
      if (!userId) throw new Error('User not authenticated. Please log in again.');

      const workoutData = {
        ...workout,
        userId,
        date: workout.date instanceof Date ? workout.date.toISOString() : workout.date,
        createdAt: new Date().toISOString(),
        synced: true
      };

      console.log('Adding workout to Firestore:', workoutData);
      const docRef = await addDoc(collection(this.firestore, 'workouts'), workoutData);
      console.log('Workout added with ID:', docRef.id);
    } catch (error: any) {
      console.error('Error adding workout:', error);
      if (error.message.includes('not authenticated')) {
        throw error;
      }
      throw new Error('Failed to save workout. Please check your internet connection and try again.');
    }
  }

  async updateWorkout(id: string, workout: Partial<Workout>): Promise<void> {
    try {
      const workoutRef = doc(this.firestore, 'workouts', id);
      await updateDoc(workoutRef, {
        ...workout,
        updatedAt: new Date().toISOString()
      });
      console.log('Workout updated successfully:', id);
    } catch (error: any) {
      console.error('Error updating workout:', error);
      throw new Error('Failed to update workout. Please try again.');
    }
  }

  async deleteWorkout(id: string): Promise<void> {
    try {
      const workoutRef = doc(this.firestore, 'workouts', id);
      await deleteDoc(workoutRef);
      console.log('Workout deleted successfully:', id);
    } catch (error: any) {
      console.error('Error deleting workout:', error);
      throw new Error('Failed to delete workout. Please try again.');
    }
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

  // Fallback to LocalStorage if offline
  private saveToLocalStorage(): void {
    localStorage.setItem('workouts', JSON.stringify(this.workouts.value));
  }

  private loadFromLocalStorage(): void {
    const stored = localStorage.getItem('workouts');
    if (stored) {
      this.workouts.next(JSON.parse(stored));
    }
  }
}
