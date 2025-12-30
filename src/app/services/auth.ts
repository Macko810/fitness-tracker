import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { UserProfile } from '../models/workout.model';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private currentUser = new BehaviorSubject<UserProfile | null>(null);
  public currentUser$ = this.currentUser.asObservable();

  constructor() {
    this.loadUser();
  }

  loadUser(): void {
    const stored = localStorage.getItem('currentUser');
    if (stored) {
      this.currentUser.next(JSON.parse(stored));
    }
  }

  login(email: string, password: string): Promise<UserProfile> {
    // Mock login - in production, call Firebase Auth
    const user: UserProfile = {
      id: Date.now().toString(),
      name: 'User',
      email,
      units: 'metric',
      theme: 'light'
    };
    this.currentUser.next(user);
    localStorage.setItem('currentUser', JSON.stringify(user));
    return Promise.resolve(user);
  }

  logout(): void {
    this.currentUser.next(null);
    localStorage.removeItem('currentUser');
  }

  updateProfile(profile: Partial<UserProfile>): void {
    const current = this.currentUser.value;
    if (current) {
      const updated = { ...current, ...profile };
      this.currentUser.next(updated);
      localStorage.setItem('currentUser', JSON.stringify(updated));
    }
  }

  isAuthenticated(): boolean {
    return this.currentUser.value !== null;
  }

  getCurrentUser(): UserProfile | null {
    return this.currentUser.value;
  }
}
