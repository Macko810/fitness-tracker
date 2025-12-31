import { Injectable, inject } from '@angular/core';
import { BehaviorSubject, Observable, from } from 'rxjs';
import { UserProfile } from '../models/workout.model';
import { 
  Auth, 
  createUserWithEmailAndPassword, 
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  User
} from '@angular/fire/auth';
import { 
  Firestore, 
  doc, 
  setDoc, 
  getDoc, 
  updateDoc 
} from '@angular/fire/firestore';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private auth = inject(Auth);
  private firestore = inject(Firestore);
  
  private currentUser = new BehaviorSubject<UserProfile | null>(null);
  public currentUser$ = this.currentUser.asObservable();

  constructor() {
    // Listen to auth state changes
    onAuthStateChanged(this.auth, async (user) => {
      if (user) {
        await this.loadUserProfile(user.uid);
      } else {
        this.currentUser.next(null);
      }
    });
  }

  async loadUserProfile(uid: string): Promise<void> {
    try {
      const userDoc = await getDoc(doc(this.firestore, 'users', uid));
      if (userDoc.exists()) {
        this.currentUser.next(userDoc.data() as UserProfile);
      } else {
        console.warn('User profile not found for uid:', uid);
      }
    } catch (error: any) {
      console.error('Error loading user profile:', error);
      throw new Error('Failed to load user profile. Please try again.');
    }
  }

  async register(email: string, password: string, name: string): Promise<UserProfile> {
    try {
      console.log('Creating user with Firebase Auth...');
      const credential = await createUserWithEmailAndPassword(this.auth, email, password);
      console.log('User created successfully:', credential.user.uid);
      
      const user: UserProfile = {
        id: credential.user.uid,
        name,
        email,
        units: 'metric',
        theme: 'light'
      };
      
      console.log('Saving user profile to Firestore...', user);
      await setDoc(doc(this.firestore, 'users', credential.user.uid), user);
      console.log('User profile saved successfully');
      
      this.currentUser.next(user);
      return user;
    } catch (error) {
      console.error('Registration error in AuthService:', error);
      throw error;
    }
  }

  async login(email: string, password: string): Promise<UserProfile> {
    try {
      const credential = await signInWithEmailAndPassword(this.auth, email, password);
      await this.loadUserProfile(credential.user.uid);
      if (!this.currentUser.value) {
        throw new Error('Failed to load user profile');
      }
      return this.currentUser.value;
    } catch (error: any) {
      console.error('Login error:', error);
      if (error.code === 'auth/invalid-credential') {
        throw new Error('Invalid email or password');
      } else if (error.code === 'auth/too-many-requests') {
        throw new Error('Too many failed login attempts. Please try again later.');
      } else if (error.code === 'auth/network-request-failed') {
        throw new Error('Network error. Please check your internet connection.');
      }
      throw error;
    }
  }

  async logout(): Promise<void> {
    try {
      await signOut(this.auth);
      this.currentUser.next(null);
      console.log('User logged out successfully');
    } catch (error: any) {
      console.error('Logout error:', error);
      throw new Error('Failed to logout. Please try again.');
    }
  }

  async updateProfile(profile: Partial<UserProfile>): Promise<void> {
    try {
      const current = this.currentUser.value;
      if (!current || !current.id) {
        throw new Error('No user is currently logged in');
      }
      const updated = { ...current, ...profile };
      await updateDoc(doc(this.firestore, 'users', current.id), updated);
      this.currentUser.next(updated);
      console.log('Profile updated successfully');
    } catch (error: any) {
      console.error('Update profile error:', error);
      if (error.message.includes('No user')) {
        throw error;
      }
      throw new Error('Failed to update profile. Please try again.');
    }
  }

  isAuthenticated(): boolean {
    return this.currentUser.value !== null;
  }

  getCurrentUser(): UserProfile | null {
    return this.currentUser.value;
  }

  getCurrentUserId(): string | null {
    return this.currentUser.value?.id || null;
  }
}
