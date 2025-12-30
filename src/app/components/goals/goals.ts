import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Goal } from '../../models/workout.model';

@Component({
  selector: 'app-goals',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './goals.html',
  styleUrl: './goals.css'
})
export class GoalsComponent implements OnInit {
  goals: Goal[] = [];
  showForm = false;
  newGoal: Goal = {
    title: '',
    description: '',
    type: 'distance',
    targetValue: 0,
    currentValue: 0,
    unit: 'km',
    progress: 0
  };

  goalTypes = ['distance', 'duration', 'frequency', 'weight', 'reps'];

  ngOnInit(): void {
    this.loadGoals();
  }

  loadGoals(): void {
    const stored = localStorage.getItem('goals');
    if (stored) {
      this.goals = JSON.parse(stored);
    } else {
      // Sample goals
      this.goals = [
        {
          id: '1',
          title: 'Run 50km this month',
          description: 'Complete a total of 50km running',
          type: 'distance',
          targetValue: 50,
          currentValue: 32,
          unit: 'km',
          progress: 64,
          createdAt: new Date()
        },
        {
          id: '2',
          title: 'Workout 20 times',
          description: 'Complete 20 workouts this month',
          type: 'frequency',
          targetValue: 20,
          currentValue: 15,
          unit: 'workouts',
          progress: 75,
          createdAt: new Date()
        }
      ];
      this.saveGoals();
    }
  }

  addGoal(): void {
    if (!this.newGoal.title || !this.newGoal.targetValue) {
      alert('Please fill in required fields');
      return;
    }

    this.newGoal.id = Date.now().toString();
    this.newGoal.createdAt = new Date();
    this.newGoal.progress = (this.newGoal.currentValue / this.newGoal.targetValue) * 100;

    this.goals.push(this.newGoal);
    this.saveGoals();
    this.showForm = false;
    this.newGoal = {
      title: '',
      description: '',
      type: 'distance',
      targetValue: 0,
      currentValue: 0,
      unit: 'km',
      progress: 0
    };
  }

  updateProgress(goal: Goal): void {
    goal.progress = (goal.currentValue / goal.targetValue) * 100;
    this.saveGoals();
  }

  deleteGoal(id: string | undefined): void {
    if (confirm('Delete this goal?')) {
      this.goals = this.goals.filter(g => g.id !== id);
      this.saveGoals();
    }
  }

  private saveGoals(): void {
    localStorage.setItem('goals', JSON.stringify(this.goals));
  }
}
