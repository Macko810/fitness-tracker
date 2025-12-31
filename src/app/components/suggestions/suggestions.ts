import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { SuggestionsService } from '../../services/suggestions';
import { ExerciseSuggestion } from '../../models/exercise-suggestion.model';
import { Exercise } from '../../models/workout.model';

interface WorkoutPanelExercise extends Exercise {
  suggestionId?: string;
  duration?: number;
  calories?: number;
}

@Component({
  selector: 'app-suggestions',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './suggestions.html',
  styleUrl: './suggestions.css'
})
export class SuggestionsComponent implements OnInit {
  suggestions: ExerciseSuggestion[] = [];
  filteredSuggestions: ExerciseSuggestion[] = [];
  selectedSuggestion: ExerciseSuggestion | null = null;
  randomSuggestion: ExerciseSuggestion | undefined;

  filterCategory = '';
  filterDifficulty = '';
  searchQuery = '';

  categories = ['cardio', 'strength', 'flexibility', 'sports'];
  difficulties = ['beginner', 'intermediate', 'advanced'];

  // Workout panel
  workoutPanel: WorkoutPanelExercise[] = [];
  showWorkoutPanel = false;

  // Highlight exercise from workout form
  highlightedExerciseId: string | null = null;

  constructor(
    private suggestionsService: SuggestionsService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.suggestionsService.suggestions$.subscribe(suggestions => {
      this.suggestions = suggestions;
      this.applyFilters();
    });
    this.getRandomSuggestion();
    
    // Check if there's an exercise to highlight
    const highlightId = sessionStorage.getItem('highlightExerciseId');
    if (highlightId) {
      this.highlightedExerciseId = highlightId;
      sessionStorage.removeItem('highlightExerciseId');
      
      // Expand and scroll to the highlighted exercise after a short delay
      setTimeout(() => {
        const exercise = this.suggestions.find(s => s.id === highlightId);
        if (exercise) {
          this.selectedSuggestion = exercise;
          // Scroll to element
          const element = document.getElementById(`exercise-${highlightId}`);
          if (element) {
            element.scrollIntoView({ behavior: 'smooth', block: 'center' });
          }
        }
      }, 300);
    }
  }

  applyFilters(): void {
    let results = this.suggestions;

    // Filter by category
    if (this.filterCategory) {
      results = results.filter(s => s.category === this.filterCategory);
    }

    // Filter by difficulty
    if (this.filterDifficulty) {
      results = results.filter(s => s.difficulty === this.filterDifficulty);
    }

    // Filter by search query
    if (this.searchQuery) {
      const query = this.searchQuery.toLowerCase();
      results = results.filter(s =>
        s.name.toLowerCase().includes(query) ||
        s.description.toLowerCase().includes(query) ||
        s.targetMuscles?.some(m => m.toLowerCase().includes(query))
      );
    }

    this.filteredSuggestions = results;
  }

  onFilterChange(): void {
    this.applyFilters();
  }

  onSearchChange(): void {
    this.applyFilters();
  }

  selectSuggestion(suggestion: ExerciseSuggestion): void {
    this.selectedSuggestion = this.selectedSuggestion?.id === suggestion.id ? null : suggestion;
  }

  addToWorkoutPanel(suggestion: ExerciseSuggestion): void {
    const exercise: WorkoutPanelExercise = {
      name: suggestion.name,
      sets: suggestion.sets || 3,
      reps: suggestion.reps || 10,
      weight: 0,
      notes: suggestion.description,
      suggestionId: suggestion.id,
      duration: suggestion.duration || 5,
      calories: suggestion.caloriesBurned || 0
    };
    this.workoutPanel.push(exercise);
    this.showWorkoutPanel = true;
  }

  removeFromPanel(index: number): void {
    this.workoutPanel.splice(index, 1);
  }

  clearPanel(): void {
    this.workoutPanel = [];
    this.showWorkoutPanel = false;
  }

  getTotalDuration(): number {
    return this.workoutPanel.reduce((total, exercise) => {
      return total + (exercise.duration || 5);
    }, 0);
  }

  getTotalCalories(): number {
    return this.workoutPanel.reduce((total, exercise) => {
      return total + (exercise.calories || 0);
    }, 0);
  }

  useInWorkout(): void {
    if (this.workoutPanel.length === 0) {
      alert('Please add exercises to the workout panel first');
      return;
    }
    
    // Determine the most common workout category from exercises
    const categoryCounts: Record<string, number> = {};
    this.workoutPanel.forEach(exercise => {
      const suggestion = this.suggestionsService.getSuggestionById(exercise.suggestionId || '');
      if (suggestion) {
        categoryCounts[suggestion.category] = (categoryCounts[suggestion.category] || 0) + 1;
      }
    });
    
    // Find the category with the most exercises
    let mostCommonCategory = 'cardio';
    let maxCount = 0;
    for (const [category, count] of Object.entries(categoryCounts)) {
      if (count > maxCount) {
        maxCount = count;
        mostCommonCategory = category;
      }
    }
    
    // Store exercises and detected category in sessionStorage to pass to workout form
    sessionStorage.setItem('suggestedExercises', JSON.stringify(this.workoutPanel));
    sessionStorage.setItem('workoutCategory', mostCommonCategory);
    this.router.navigate(['/workouts/new']);
  }

  getRandomSuggestion(): void {
    const category = this.filterCategory || undefined;
    if (category) {
      this.randomSuggestion = this.suggestionsService.getRandomSuggestionByCategory(category);
    } else {
      this.randomSuggestion = this.suggestionsService.getRandomSuggestion();
    }
  }

  getDifficultyClass(difficulty: string): string {
    switch (difficulty) {
      case 'beginner':
        return 'difficulty-beginner';
      case 'intermediate':
        return 'difficulty-intermediate';
      case 'advanced':
        return 'difficulty-advanced';
      default:
        return '';
    }
  }

  getCategoryIcon(category: string): string {
    switch (category) {
      case 'cardio':
        return '🏃';
      case 'strength':
        return '💪';
      case 'flexibility':
        return '🧘';
      case 'sports':
        return '⚽';
      default:
        return '✨';
    }
  }
}
