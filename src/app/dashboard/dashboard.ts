import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dashboard.html',
  styleUrls: ['./dashboard.css']
})
export class DashboardComponent {
  
  constructor(private router: Router) {}
  
  logout() {
    // Simple logout - go back to signup
    this.router.navigate(['/auth/signup']);
  }
}
