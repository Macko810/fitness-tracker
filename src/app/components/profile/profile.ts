import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../services/auth';
import { UserProfile } from '../../models/workout.model';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './profile.html',
  styleUrl: './profile.css'
})
export class ProfileComponent implements OnInit {
  user: UserProfile = {
    name: '',
    email: '',
    units: 'metric',
    theme: 'light'
  };

  isEditing = false;
  saveSuccess = false;

  constructor(private authService: AuthService) {}

  ngOnInit(): void {
    const currentUser = this.authService.getCurrentUser();
    if (currentUser) {
      this.user = { ...currentUser };
    }
  }

  toggleEdit(): void {
    this.isEditing = !this.isEditing;
  }

  saveProfile(): void {
    this.authService.updateProfile(this.user)
      .then(() => {
        this.isEditing = false;
        this.saveSuccess = true;
        
        // Apply theme immediately
        if (this.user.theme === 'dark') {
          document.body.classList.add('dark-theme');
        } else {
          document.body.classList.remove('dark-theme');
        }
        
        setTimeout(() => {
          this.saveSuccess = false;
        }, 3000);
      })
      .catch(err => {
        console.error('Error saving profile:', err);
        const message = err.message || 'Failed to save profile';
        alert(message);
      });
  }

  logout(): void {
    if (confirm('Are you sure you want to logout?')) {
      this.authService.logout()
        .then(() => {
          window.location.href = '/';
        })
        .catch(err => {
          console.error('Error logging out:', err);
          const message = err.message || 'Failed to logout';
          alert(message);
          // Force logout anyway
          window.location.href = '/';
        });
    }
  }
}
