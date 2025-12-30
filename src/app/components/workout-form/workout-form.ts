import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { WorkoutService } from '../../services/workout';
import { Workout, Exercise } from '../../models/workout.model';

@Component({
  selector: 'app-workout-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './workout-form.html',
  styleUrl: './workout-form.css'
})
export class WorkoutFormComponent implements OnInit {
  workout: Workout = {
    date: new Date(),
    type: 'cardio',
    name: '',
    duration: 0,
    exercises: [],
    notes: ''
  };

  workoutTypes = ['cardio', 'strength', 'flexibility', 'sports'];
  isEditMode = false;
  newExercise: Exercise = { name: '', sets: 0, reps: 0 };

  constructor(
    private workoutService: WorkoutService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      const existing = this.workoutService.getWorkout(id);
      if (existing) {
        this.workout = JSON.parse(JSON.stringify(existing));
        this.isEditMode = true;
      }
    }
  }

  addExercise(): void {
    if (this.newExercise.name && this.newExercise.sets > 0 && this.newExercise.reps > 0) {
      this.workout.exercises?.push({ ...this.newExercise });
      this.newExercise = { name: '', sets: 0, reps: 0 };
    }
  }

  removeExercise(index: number): void {
    this.workout.exercises?.splice(index, 1);
  }

  saveWorkout(): void {
    if (!this.workout.name || !this.workout.duration) {
      alert('Please fill in required fields');
      return;
    }

    if (this.isEditMode && this.workout.id) {
      this.workoutService.updateWorkout(this.workout.id, this.workout);
    } else {
      this.workoutService.addWorkout(this.workout);
    }

    this.router.navigate(['/workouts']);
  }

  cancel(): void {
    this.router.navigate(['/workouts']);
  }
}
