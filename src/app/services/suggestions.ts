import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { ExerciseSuggestion, SuggestionFilter } from '../models/exercise-suggestion.model';

@Injectable({
  providedIn: 'root'
})
export class SuggestionsService {
  private readonly STORAGE_KEY = 'exercise_suggestions';
  private readonly VERSION_KEY = 'exercise_suggestions_version';
  private readonly CURRENT_VERSION = '3'; // Increment this when updating default exercises
  private suggestionsSubject = new BehaviorSubject<ExerciseSuggestion[]>([]);
  public suggestions$: Observable<ExerciseSuggestion[]> = this.suggestionsSubject.asObservable();

  private defaultSuggestions: ExerciseSuggestion[] = [
    // CARDIO
    {
      id: 'cardio-1',
      name: 'Running',
      description: 'Steady-paced running for cardiovascular endurance',
      category: 'cardio',
      difficulty: 'beginner',
      duration: 30,
      targetMuscles: ['legs', 'glutes', 'core'],
      caloriesBurned: 300,
      instructions: [
        'Warm up with a light jog for 5 minutes',
        'Run at a comfortable pace where you can still talk',
        'Cool down with a slow jog for 5 minutes',
        'Stretch your legs and calves'
      ],
      equipment: ['Running shoes'],
      tips: ['Keep your posture upright', 'Land mid-foot', 'Breathe steadily']
    },
    {
      id: 'cardio-2',
      name: 'Cycling',
      description: 'Low-impact cardiovascular exercise on a bike',
      category: 'cardio',
      difficulty: 'beginner',
      duration: 45,
      targetMuscles: ['quads', 'hamstrings', 'calves'],
      caloriesBurned: 250,
      instructions: [
        'Adjust seat height so your leg is slightly bent at the bottom',
        'Maintain a steady cadence of 80-100 RPM',
        'Keep your upper body relaxed',
        'Vary intensity throughout the session'
      ],
      equipment: ['Bicycle', 'Helmet'],
      tips: ['Keep core engaged', 'Vary terrain for challenge', 'Stay hydrated']
    },
    {
      id: 'cardio-3',
      name: 'Jump Rope',
      description: 'High-intensity cardiovascular exercise',
      category: 'cardio',
      difficulty: 'intermediate',
      duration: 15,
      targetMuscles: ['calves', 'core', 'shoulders'],
      caloriesBurned: 200,
      instructions: [
        'Start with feet together',
        'Jump on the balls of your feet',
        'Swing rope overhead and jump over it',
        'Maintain steady rhythm'
      ],
      equipment: ['Jump rope'],
      tips: ['Start slow and build speed', 'Keep elbows close to body', 'Land softly']
    },
    {
      id: 'cardio-4',
      name: 'HIIT Sprints',
      description: 'High-intensity interval training sprints',
      category: 'cardio',
      difficulty: 'advanced',
      duration: 20,
      targetMuscles: ['legs', 'glutes', 'core'],
      caloriesBurned: 400,
      instructions: [
        'Warm up for 2 minutes',
        'Sprint at max effort for 30 seconds',
        'Rest for 30 seconds',
        'Repeat 8-10 times',
        'Cool down for 2 minutes'
      ],
      equipment: ['Running space'],
      tips: ['Go all out during sprints', 'Maintain proper form', 'Recover between sets']
    },
    {
      id: 'cardio-5',
      name: 'Swimming',
      description: 'Full-body, low-impact cardiovascular exercise',
      category: 'cardio',
      difficulty: 'beginner',
      duration: 30,
      targetMuscles: ['shoulders', 'back', 'legs', 'core'],
      caloriesBurned: 280,
      instructions: [
        'Warm up with easy strokes for 5 minutes',
        'Swim various strokes: freestyle, backstroke, breaststroke',
        'Take brief rest intervals',
        'Cool down with slow swimming'
      ],
      equipment: ['Swimming pool', 'Swimwear'],
      tips: ['Focus on form over speed', 'Breathe rhythmically', 'Stay hydrated after pool']
    },

    // STRENGTH
    {
      id: 'strength-1',
      name: 'Push-ups',
      description: 'Bodyweight upper body strength exercise',
      category: 'strength',
      difficulty: 'beginner',
      duration: 10,
      sets: 3,
      reps: 10,
      targetMuscles: ['chest', 'shoulders', 'triceps', 'core'],
      caloriesBurned: 50,
      instructions: [
        'Start in a plank position with hands shoulder-width apart',
        'Lower your body until your chest nearly touches the floor',
        'Push back up to the starting position',
        'Keep your body in a straight line'
      ],
      equipment: ['None'],
      tips: ['Engage your core', 'Keep elbows at 45-degree angle', 'Modify on knees if needed']
    },
    {
      id: 'strength-2',
      name: 'Squats',
      description: 'Lower body strength exercise targeting legs',
      category: 'strength',
      difficulty: 'beginner',
      duration: 12,
      sets: 3,
      reps: 15,
      targetMuscles: ['quads', 'hamstrings', 'glutes'],
      caloriesBurned: 80,
      instructions: [
        'Stand with feet shoulder-width apart',
        'Lower your body by bending your knees and hips',
        'Go down until your thighs are parallel to the floor',
        'Push through your heels to return to standing'
      ],
      equipment: ['None or dumbbells'],
      tips: ['Keep your chest up', 'Knees should track over toes', 'Full range of motion']
    },
    {
      id: 'strength-3',
      name: 'Deadlifts',
      description: 'Full-body compound strength exercise',
      category: 'strength',
      difficulty: 'advanced',
      duration: 15,
      sets: 3,
      reps: 5,
      targetMuscles: ['back', 'glutes', 'hamstrings', 'core'],
      caloriesBurned: 100,
      instructions: [
        'Stand with feet hip-width apart, bar over mid-foot',
        'Bend at the hips and knees to grip the bar',
        'Keep your back straight and chest up',
        'Drive through your heels to lift the bar',
        'Lower with control'
      ],
      equipment: ['Barbell', 'Weights'],
      tips: ['Perfect form before heavy weight', 'Engage lats', 'Keep bar close to body']
    },
    {
      id: 'strength-4',
      name: 'Bench Press',
      description: 'Upper body pressing strength exercise',
      category: 'strength',
      difficulty: 'intermediate',
      duration: 15,
      sets: 4,
      reps: 8,
      targetMuscles: ['chest', 'shoulders', 'triceps'],
      caloriesBurned: 90,
      instructions: [
        'Lie on a flat bench with feet on floor',
        'Grip the bar slightly wider than shoulder-width',
        'Lower the bar to your chest',
        'Press the bar back up to starting position'
      ],
      equipment: ['Barbell', 'Bench', 'Weights'],
      tips: ['Feet flat on ground', 'Arch your back slightly', 'Control the descent']
    },
    {
      id: 'strength-5',
      name: 'Pull-ups',
      description: 'Upper body pulling strength exercise',
      category: 'strength',
      difficulty: 'advanced',
      duration: 10,
      sets: 3,
      reps: 8,
      targetMuscles: ['back', 'biceps', 'shoulders'],
      caloriesBurned: 70,
      instructions: [
        'Hang from a pull-up bar with hands shoulder-width apart',
        'Pull yourself up until your chin is above the bar',
        'Lower yourself with control',
        'Maintain strict form throughout'
      ],
      equipment: ['Pull-up bar'],
      tips: ['Full range of motion', 'Engage your lats', 'Use resistance bands if needed']
    },
    {
      id: 'strength-6',
      name: 'Dumbbell Rows',
      description: 'Back and strength building exercise',
      category: 'strength',
      difficulty: 'intermediate',
      duration: 12,
      sets: 3,
      reps: 10,
      targetMuscles: ['back', 'biceps', 'core'],
      caloriesBurned: 60,
      instructions: [
        'Bend over with a dumbbell in each hand',
        'Keep your back straight and core engaged',
        'Row the dumbbells up to your torso',
        'Lower with control'
      ],
      equipment: ['Dumbbells'],
      tips: ['Lead with elbows', 'Squeeze your shoulder blades', 'Full range of motion']
    },

    // FLEXIBILITY
    {
      id: 'flexibility-1',
      name: 'Static Stretching',
      description: 'Holding stretches to improve flexibility',
      category: 'flexibility',
      difficulty: 'beginner',
      duration: 15,
      targetMuscles: ['all major muscle groups'],
      caloriesBurned: 45,
      instructions: [
        'Hold each stretch for 20-30 seconds',
        'Focus on major muscle groups',
        'Never bounce or force stretches',
        'Breathe deeply and relax'
      ],
      equipment: ['None or yoga mat'],
      tips: ['Stretch after workouts', 'Never push to pain', 'Consistency is key']
    },
    {
      id: 'flexibility-2',
      name: 'Yoga Flow',
      description: 'Dynamic yoga sequence for flexibility and balance',
      category: 'flexibility',
      difficulty: 'beginner',
      duration: 30,
      targetMuscles: ['all muscle groups', 'core'],
      caloriesBurned: 120,
      instructions: [
        'Start with sun salutations',
        'Move through various asanas',
        'Focus on breath work',
        'End with relaxation'
      ],
      equipment: ['Yoga mat'],
      tips: ['Listen to your body', 'Modify poses as needed', 'Practice regularly']
    },
    {
      id: 'flexibility-3',
      name: 'Pilates',
      description: 'Core-focused flexibility and strength workout',
      category: 'flexibility',
      difficulty: 'intermediate',
      duration: 45,
      targetMuscles: ['core', 'back', 'shoulders'],
      caloriesBurned: 180,
      instructions: [
        'Perform controlled movements',
        'Focus on breathing',
        'Engage your core throughout',
        'Emphasize quality over quantity'
      ],
      equipment: ['Mat or reformer'],
      tips: ['Maintain neutral spine', 'Control movements', 'Proper breathing essential']
    },
    {
      id: 'flexibility-4',
      name: 'Foam Rolling',
      description: 'Self-myofascial release for recovery',
      category: 'flexibility',
      difficulty: 'beginner',
      duration: 15,
      targetMuscles: ['all muscle groups'],
      caloriesBurned: 40,
      instructions: [
        'Roll each muscle group for 30-60 seconds',
        'Move slowly over the muscle',
        'Apply moderate pressure',
        'Focus on tight areas'
      ],
      equipment: ['Foam roller'],
      tips: ['Avoid rolling directly on joints', 'Move slowly', 'Drink water after']
    },

    // SPORTS
    {
      id: 'sports-1',
      name: 'Basketball',
      description: 'High-energy team sport for cardio and agility',
      category: 'sports',
      difficulty: 'intermediate',
      duration: 60,
      targetMuscles: ['legs', 'core', 'shoulders'],
      caloriesBurned: 400,
      instructions: [
        'Warm up before playing',
        'Practice shooting, dribbling, and defensive stance',
        'Play full court games',
        'Cool down and stretch afterward'
      ],
      equipment: ['Basketball', 'Court', 'Proper footwear'],
      tips: ['Stay hydrated', 'Use proper footwear', 'Focus on fundamentals']
    },
    {
      id: 'sports-2',
      name: 'Tennis',
      description: 'Racquet sport for cardio, agility, and coordination',
      category: 'sports',
      difficulty: 'intermediate',
      duration: 60,
      targetMuscles: ['legs', 'shoulders', 'core'],
      caloriesBurned: 350,
      instructions: [
        'Warm up with light movements',
        'Practice serving and groundstrokes',
        'Play matches with opponents',
        'Cool down and stretch'
      ],
      equipment: ['Tennis racquet', 'Tennis balls', 'Court'],
      tips: ['Proper footwork is key', 'Follow through on shots', 'Stay alert']
    },
    {
      id: 'sports-3',
      name: 'Soccer',
      description: 'Dynamic team sport for endurance and coordination',
      category: 'sports',
      difficulty: 'intermediate',
      duration: 90,
      targetMuscles: ['legs', 'core', 'cardiovascular'],
      caloriesBurned: 450,
      instructions: [
        'Warm up with dynamic stretches',
        'Practice ball control and passing',
        'Play matches',
        'Cool down thoroughly'
      ],
      equipment: ['Soccer ball', 'Field', 'Shin guards'],
      tips: ['Work on first touch', 'Communicate with teammates', 'Stay hydrated']
    }
  ];

  constructor() {
    this.loadSuggestions();
  }

  private loadSuggestions(): void {
    const storedVersion = localStorage.getItem(this.VERSION_KEY);
    const stored = localStorage.getItem(this.STORAGE_KEY);
    
    // If version doesn't match or no data exists, reload with defaults
    if (storedVersion !== this.CURRENT_VERSION || !stored) {
      console.log('Updating exercise suggestions to latest version...');
      this.initializeDefaultSuggestions();
      return;
    }
    
    try {
      this.suggestionsSubject.next(JSON.parse(stored));
    } catch {
      this.initializeDefaultSuggestions();
    }
  }

  private initializeDefaultSuggestions(): void {
    this.suggestionsSubject.next(this.defaultSuggestions);
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(this.defaultSuggestions));
    localStorage.setItem(this.VERSION_KEY, this.CURRENT_VERSION);
  }

  getSuggestions(): ExerciseSuggestion[] {
    return this.suggestionsSubject.value;
  }

  getSuggestionById(id: string): ExerciseSuggestion | undefined {
    return this.getSuggestions().find(s => s.id === id);
  }

  getSuggestionsByCategory(category: string): ExerciseSuggestion[] {
    return this.getSuggestions().filter(s => s.category === category);
  }

  getSuggestionsByDifficulty(difficulty: string): ExerciseSuggestion[] {
    return this.getSuggestions().filter(s => s.difficulty === difficulty);
  }

  getSuggestionsByMuscle(muscle: string): ExerciseSuggestion[] {
    return this.getSuggestions().filter(s => 
      s.targetMuscles?.some(m => m.toLowerCase().includes(muscle.toLowerCase()))
    );
  }

  filterSuggestions(filter: SuggestionFilter): ExerciseSuggestion[] {
    let results = this.getSuggestions();

    if (filter.category) {
      results = results.filter(s => s.category === filter.category);
    }

    if (filter.difficulty) {
      results = results.filter(s => s.difficulty === filter.difficulty);
    }

    if (filter.targetMuscle) {
      results = results.filter(s =>
        s.targetMuscles?.some(m => m.toLowerCase().includes(filter.targetMuscle!.toLowerCase()))
      );
    }

    return results;
  }

  getRandomSuggestion(): ExerciseSuggestion | undefined {
    const suggestions = this.getSuggestions();
    return suggestions[Math.floor(Math.random() * suggestions.length)];
  }

  getRandomSuggestionByCategory(category: string): ExerciseSuggestion | undefined {
    const suggestions = this.getSuggestionsByCategory(category);
    return suggestions[Math.floor(Math.random() * suggestions.length)] || undefined;
  }

  addCustomSuggestion(suggestion: ExerciseSuggestion): void {
    const suggestions = this.getSuggestions();
    suggestion.id = suggestion.id || `custom-${Date.now()}`;
    suggestions.push(suggestion);
    this.suggestionsSubject.next(suggestions);
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(suggestions));
  }

  updateSuggestion(id: string, suggestion: ExerciseSuggestion): void {
    const suggestions = this.getSuggestions();
    const index = suggestions.findIndex(s => s.id === id);
    if (index !== -1) {
      suggestions[index] = suggestion;
      this.suggestionsSubject.next(suggestions);
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(suggestions));
    }
  }

  deleteSuggestion(id: string): void {
    const suggestions = this.getSuggestions().filter(s => s.id !== id);
    this.suggestionsSubject.next(suggestions);
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(suggestions));
  }
}
