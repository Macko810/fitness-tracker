import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { WorkoutService } from '../../services/workout';
import { Workout } from '../../models/workout.model';

@Component({
  selector: 'app-workout-log',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule],
  templateUrl: './workout-log.html',
  styleUrl: './workout-log.css'
})
export class WorkoutLogComponent implements OnInit {
  workouts: Workout[] = [];
  filteredWorkouts: Workout[] = [];
  filterType: string = '';
  searchText: string = '';

  workoutTypes = ['cardio', 'strength', 'flexibility', 'sports'];

  constructor(private workoutService: WorkoutService) {}

  ngOnInit(): void {
    this.workoutService.workouts$.subscribe(workouts => {
      this.workouts = workouts;
      this.applyFilters();
    });
  }

  applyFilters(): void {
    this.filteredWorkouts = this.workouts.filter(w => {
      const typeMatch = !this.filterType || w.type === this.filterType;
      const textMatch = !this.searchText || w.name.toLowerCase().includes(this.searchText.toLowerCase());
      return typeMatch && textMatch;
    });

    this.filteredWorkouts.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  }

  deleteWorkout(id: string): void {
    if (confirm('Are you sure you want to delete this workout?')) {
      this.workoutService.deleteWorkout(id)
        .then(() => {
          console.log('Workout deleted successfully');
        })
        .catch(err => {
          console.error('Error deleting workout:', err);
          const message = err.message || 'Failed to delete workout';
          alert(message);
        });
    }
  }

  onFilterChange(): void {
    this.applyFilters();
  }

  onSearchChange(): void {
    this.applyFilters();
  }
}
