import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ApiService, Application } from '../../services/api.service';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-applications',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './applications.html'
})
export class Applications implements OnInit {
  items: Application[] = [];
  loading = true;
  error = '';

  get applications(): Application[] {
    return this.items;
  }

  constructor(public auth: AuthService, private api: ApiService) {}

  ngOnInit(): void {
    if (!this.auth.isLoggedIn) {
      this.loading = false;
      this.error = 'Please log in to view your applications.';
      return;
    }
    this.api.myApplications().subscribe({
      next: (a) => {
        this.items = a;
        this.loading = false;
      },
      error: (e) => {
        this.error = e.error?.message || 'Could not load applications.';
        this.loading = false;
      }
    });
  }
}
