import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [RouterLink, CommonModule],
  templateUrl: './header.html',
  styleUrl: './header.css'
})
export class HeaderComponent {
  navItems = [
    { label: 'Dashboard', route: '/dashboard' },
    { label: 'Workouts', route: '/workouts' },
    { label: 'Goals', route: '/goals' },
    { label: 'Suggestions', route: '/suggestions' },
    { label: 'Profile', route: '/profile' }
  ];

  toggleMenu(): void {
    const menu = document.querySelector('.nav-menu');
    menu?.classList.toggle('active');
  }
}
