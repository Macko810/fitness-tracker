import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class LoginComponent {
  email = '';
  password = '';
  name = '';
  isRegisterMode = false;
  loading = false;
  errorMessage = '';

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  async login(): Promise<void> {
    if (!this.email || !this.password) {
      this.errorMessage = 'Please enter email and password';
      return;
    }

    this.loading = true;
    this.errorMessage = '';

    try {
      console.log('Attempting login for:', this.email);
      await this.authService.login(this.email, this.password);
      console.log('Login successful, navigating to dashboard');
      this.router.navigate(['/dashboard']);
    } catch (error: any) {
      console.error('Login error:', error);
      
      // Provide more specific error messages
      if (error.code === 'auth/user-not-found' || error.code === 'auth/wrong-password') {
        this.errorMessage = 'Invalid email or password';
      } else if (error.code === 'auth/invalid-email') {
        this.errorMessage = 'Invalid email address';
      } else if (error.code === 'auth/user-disabled') {
        this.errorMessage = 'This account has been disabled';
      } else {
        this.errorMessage = error.message || 'Login failed. Check console for details.';
      }
    } finally {
      this.loading = false;
    }
  }

  async register(): Promise<void> {
    if (!this.email || !this.password || !this.name) {
      this.errorMessage = 'Please fill in all fields';
      return;
    }

    if (this.password.length < 6) {
      this.errorMessage = 'Password must be at least 6 characters';
      return;
    }

    this.loading = true;
    this.errorMessage = '';

    try {
      console.log('Starting registration for:', this.email);
      await this.authService.register(this.email, this.password, this.name);
      console.log('Registration successful, navigating to dashboard');
      this.router.navigate(['/dashboard']);
    } catch (error: any) {
      console.error('Registration error:', error);
      
      // Provide more specific error messages
      if (error.code === 'auth/email-already-in-use') {
        this.errorMessage = 'This email is already registered';
      } else if (error.code === 'auth/invalid-email') {
        this.errorMessage = 'Invalid email address';
      } else if (error.code === 'auth/weak-password') {
        this.errorMessage = 'Password is too weak';
      } else if (error.code === 'auth/operation-not-allowed') {
        this.errorMessage = 'Email/password authentication is not enabled in Firebase';
      } else {
        this.errorMessage = error.message || 'Registration failed. Check console for details.';
      }
    } finally {
      this.loading = false;
    }
  }

  toggleMode(): void {
    this.isRegisterMode = !this.isRegisterMode;
    this.errorMessage = '';
  }
}
