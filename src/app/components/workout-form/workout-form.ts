import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { WorkoutService } from '../../services/workout';
import { SuggestionsService } from '../../services/suggestions';
import { Workout, Exercise } from '../../models/workout.model';
import { ExerciseSuggestion } from '../../models/exercise-suggestion.model';

@Component({
  selector: 'app-workout-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './workout-form.html',
  styleUrl: './workout-form.css'
})
export class WorkoutFormComponent implements OnInit {
  workout: Workout = {
    date: new Date().toISOString().split('T')[0] as any,
    time: '',
    type: 'cardio',
    name: '',
    duration: 0,
    exercises: [],
    notes: ''
  };

  workoutTypes = ['cardio', 'strength', 'flexibility', 'sports'];
  isEditMode = false;
  newExercise: Exercise = { name: '', sets: 0, reps: 0 };
  
  // Suggestions
  suggestedExercises: ExerciseSuggestion[] = [];
  showSuggestions = false;

  // Exercise list for datalist
  allExercisesList: ExerciseSuggestion[] = [];
  selectedExerciseSuggestion: ExerciseSuggestion | null = null;
  estimatedCalories: number = 0;

  constructor(
    private workoutService: WorkoutService,
    private suggestionsService: SuggestionsService,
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
    this.loadSuggestionsForWorkoutType();
    
    // Load all exercises for datalist
    this.allExercisesList = this.suggestionsService.getSuggestions();
    
    // Load exercises from suggestions panel if they exist
    const suggestedExercisesJson = sessionStorage.getItem('suggestedExercises');
    if (suggestedExercisesJson) {
      try {
        const suggestedExercises = JSON.parse(suggestedExercisesJson);
        this.workout.exercises = [...(this.workout.exercises || []), ...suggestedExercises];
        
        // Auto-set duration based on the sum of individual exercise durations
        if (this.workout.duration === 0 && suggestedExercises.length > 0) {
          this.workout.duration = suggestedExercises.reduce((total: number, ex: any) => {
            return total + (ex.duration || 5); // Use exercise duration or default to 5 minutes
          }, 0);
        }
        
        // Calculate total calories from exercises
        if (suggestedExercises.length > 0) {
          this.workout.calories = (this.workout.calories || 0) + suggestedExercises.reduce((total: number, ex: any) => {
            return total + (ex.calories || 0);
          }, 0);
        }
        
        // Auto-detect workout type based on exercise categories
        const categoryData = sessionStorage.getItem('workoutCategory');
        if (categoryData) {
          this.workout.type = categoryData as 'cardio' | 'strength' | 'flexibility' | 'sports';
          sessionStorage.removeItem('workoutCategory');
        }
        
        sessionStorage.removeItem('suggestedExercises'); // Clear after use
      } catch (e) {
        console.error('Error loading suggested exercises:', e);
      }
    }
  }

  loadSuggestionsForWorkoutType(): void {
    // Get random exercises from all categories
    const allSuggestions = this.suggestionsService.getSuggestions();
    // Shuffle and take first 5
    this.suggestedExercises = allSuggestions
      .sort(() => Math.random() - 0.5)
      .slice(0, 5);
  }

  onWorkoutTypeChange(): void {
    this.loadSuggestionsForWorkoutType();
    this.showSuggestions = true;
  }

  addSuggestedExercise(suggestion: ExerciseSuggestion): void {
    if (suggestion.sets && suggestion.reps) {
      const exercise: Exercise = {
        name: suggestion.name,
        sets: suggestion.sets,
        reps: suggestion.reps,
        weight: 0,
        notes: suggestion.description
      };
      this.workout.exercises?.push(exercise);
      this.showSuggestions = false;
    }
  }

  goToSuggestionPage(exerciseId: string): void {
    // Store the exercise ID to highlight it on the suggestions page
    sessionStorage.setItem('highlightExerciseId', exerciseId);
    this.router.navigate(['/suggestions']);
  }

  addExercise(): void {
    if (this.newExercise.name && this.newExercise.sets > 0 && this.newExercise.reps > 0) {
      this.workout.exercises?.push({ ...this.newExercise });
      this.newExercise = { name: '', sets: 0, reps: 0 };
      this.estimatedCalories = 0;
      this.selectedExerciseSuggestion = null;
    }
  }

  onExerciseNameChange(): void {
    // Find matching exercise from suggestions
    const matchingExercise = this.allExercisesList.find(
      ex => ex.name.toLowerCase() === this.newExercise.name.toLowerCase()
    );
    
    if (matchingExercise) {
      this.selectedExerciseSuggestion = matchingExercise;
      // Calculate estimated calories based on sets and duration
      if (matchingExercise.caloriesBurned) {
        // Rough estimate: base calories * (sets/3) for strength exercises
        const multiplier = this.newExercise.sets > 0 ? this.newExercise.sets / 3 : 1;
        this.estimatedCalories = Math.round(matchingExercise.caloriesBurned * multiplier);
      }
      // Auto-fill sets and reps if available
      if (!this.newExercise.sets && matchingExercise.sets) {
        this.newExercise.sets = matchingExercise.sets;
      }
      if (!this.newExercise.reps && matchingExercise.reps) {
        this.newExercise.reps = matchingExercise.reps;
      }
    } else {
      this.selectedExerciseSuggestion = null;
      this.estimatedCalories = 0;
    }
  }

  removeExercise(index: number): void {
    this.workout.exercises?.splice(index, 1);
  }

  saveWorkout(): void {
    console.log('saveWorkout called', this.workout);
    
    // Auto-generate workout name if empty
    if (!this.workout.name || !this.workout.name.trim()) {
      if (this.workout.exercises && this.workout.exercises.length > 0) {
        // Use first exercise name + type
        const firstExercise = this.workout.exercises[0].name;
        const date = new Date(this.workout.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
        this.workout.name = `${firstExercise} - ${date}`;
      } else {
        // Use workout type
        const date = new Date(this.workout.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
        this.workout.name = `${this.workout.type.charAt(0).toUpperCase() + this.workout.type.slice(1)} Workout - ${date}`;
      }
    }
    
    // Auto-set duration if empty based on exercises (5 minutes per exercise, or default 30)
    if (!this.workout.duration || this.workout.duration <= 0) {
      if (this.workout.exercises && this.workout.exercises.length > 0) {
        this.workout.duration = this.workout.exercises.length * 5;
      } else {
        this.workout.duration = 30; // Default to 30 minutes
      }
    }

    if (this.isEditMode && this.workout.id) {
      console.log('Updating workout...');
      this.workoutService.updateWorkout(this.workout.id, this.workout)
        .then(() => {
          console.log('Update successful, navigating...');
          this.router.navigate(['/workouts']);
        })
        .catch(err => {
          console.error('Error updating workout:', err);
          const message = err.message || 'Failed to update workout';
          alert(message);
        });
    } else {
      console.log('Adding new workout...');
      this.workoutService.addWorkout(this.workout)
        .then(() => {
          console.log('Add successful, navigating...');
          this.router.navigate(['/workouts']);
        })
        .catch(err => {
          console.error('Error adding workout:', err);
          const message = err.message || 'Failed to save workout';
          alert(message);
        });
    }
  }

  cancel(): void {
    this.router.navigate(['/workouts']);
  }
}
