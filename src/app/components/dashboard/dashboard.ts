import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BaseChartDirective } from 'ng2-charts';
import { Chart, ChartOptions, registerables } from 'chart.js';
import { WorkoutService } from '../../services/workout';
import { Workout } from '../../models/workout.model';

// Register Chart.js components
Chart.register(...registerables);

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, BaseChartDirective],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class DashboardComponent implements OnInit {
  workouts: Workout[] = [];
  stats = {
    totalWorkouts: 0,
    totalDuration: 0,
    totalCalories: 0,
    thisWeek: 0
  };

  // Chart data
  chartLabels: string[] = [];
  chartDataDuration: number[] = [];
  chartDataCalories: number[] = [];

  chartOptions: ChartOptions = {
    responsive: true,
    maintainAspectRatio: true,
    plugins: {
      legend: { display: true, position: 'top' }
    }
  };

  doughnutChartLabels: string[] = [];
  doughnutChartData: number[] = [];

  constructor(private workoutService: WorkoutService) {}

  ngOnInit(): void {
    this.workoutService.workouts$.subscribe(workouts => {
      this.workouts = workouts;
      this.calculateStats();
      this.prepareChartData();
    });
  }

  private calculateStats(): void {
    this.stats.totalWorkouts = this.workouts.length;
    this.stats.totalDuration = this.workouts.reduce((sum, w) => sum + w.duration, 0);
    this.stats.totalCalories = this.workouts.reduce((sum, w) => sum + (w.calories || 0), 0);

    const oneWeekAgo = new Date();
    oneWeekAgo.setDate(oneWeekAgo.getDate() - 7);
    this.stats.thisWeek = this.workouts.filter(w => new Date(w.date) >= oneWeekAgo).length;
  }

  private prepareChartData(): void {
    const last7Days = this.getLast7Days();
    this.chartLabels = last7Days.map(d => d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }));

    this.chartDataDuration = last7Days.map(day => {
      return this.workouts
        .filter(w => new Date(w.date).toDateString() === day.toDateString())
        .reduce((sum, w) => sum + w.duration, 0);
    });

    this.chartDataCalories = last7Days.map(day => {
      return this.workouts
        .filter(w => new Date(w.date).toDateString() === day.toDateString())
        .reduce((sum, w) => sum + (w.calories || 0), 0);
    });

    // Workout type distribution
    const typeCount = this.workouts.reduce((acc, w) => {
      acc[w.type] = (acc[w.type] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);

    this.doughnutChartLabels = Object.keys(typeCount);
    this.doughnutChartData = Object.values(typeCount);
  }

  private getLast7Days(): Date[] {
    const days: Date[] = [];
    for (let i = 6; i >= 0; i--) {
      const date = new Date();
      date.setDate(date.getDate() - i);
      days.push(date);
    }
    return days;
  }

  getWorkoutCalories(workout: any): number {
    // If calories are already set, use them
    if (workout.calories) {
      return workout.calories;
    }
    // Otherwise, calculate from exercises
    if (workout.exercises && Array.isArray(workout.exercises)) {
      return workout.exercises.reduce((total: number, exercise: any) => {
        return total + (exercise.calories || 0);
      }, 0);
    }
    return 0;
  }
}
