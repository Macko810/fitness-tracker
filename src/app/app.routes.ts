import { Routes } from '@angular/router';
import { DashboardComponent } from './components/dashboard/dashboard';
import { WorkoutLogComponent } from './components/workout-log/workout-log';
import { WorkoutFormComponent } from './components/workout-form/workout-form';
import { GoalsComponent } from './components/goals/goals';
import { ProfileComponent } from './components/profile/profile';
import { LoginComponent } from './components/login/login';
import { SuggestionsComponent } from './components/suggestions/suggestions';
import { authGuard } from './guards/auth-guard';

export const routes: Routes = [
  { path: 'login', component: LoginComponent, data: { renderMode: 'Client' } },
  { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
  { path: 'dashboard', component: DashboardComponent, canActivate: [authGuard], data: { renderMode: 'Client' } },
  { path: 'workouts', component: WorkoutLogComponent, canActivate: [authGuard], data: { renderMode: 'Client' } },
  { path: 'workouts/new', component: WorkoutFormComponent, canActivate: [authGuard], data: { renderMode: 'Client' } },
  { path: 'workouts/:id/edit', component: WorkoutFormComponent, canActivate: [authGuard], data: { renderMode: 'Client' } },
  { path: 'goals', component: GoalsComponent, canActivate: [authGuard], data: { renderMode: 'Client' } },
  { path: 'suggestions', component: SuggestionsComponent, canActivate: [authGuard], data: { renderMode: 'Client' } },
  { path: 'profile', component: ProfileComponent, canActivate: [authGuard], data: { renderMode: 'Client' } }
];
