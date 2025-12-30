import { Routes } from '@angular/router';
import { DashboardComponent } from './components/dashboard/dashboard';
import { WorkoutLogComponent } from './components/workout-log/workout-log';
import { WorkoutFormComponent } from './components/workout-form/workout-form';
import { GoalsComponent } from './components/goals/goals';
import { ProfileComponent } from './components/profile/profile';

export const routes: Routes = [
  { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
  { path: 'dashboard', component: DashboardComponent, data: { renderMode: 'Client' } },
  { path: 'workouts', component: WorkoutLogComponent, data: { renderMode: 'Client' } },
  { path: 'workouts/new', component: WorkoutFormComponent, data: { renderMode: 'Client' } },
  { path: 'workouts/:id/edit', component: WorkoutFormComponent, data: { renderMode: 'Client' } },
  { path: 'goals', component: GoalsComponent, data: { renderMode: 'Client' } },
  { path: 'profile', component: ProfileComponent, data: { renderMode: 'Client' } }
];
