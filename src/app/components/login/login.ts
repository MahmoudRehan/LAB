import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth';
import { HttpErrorResponse } from '@angular/common/http';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  form = {
    email: '',
    password: '',
  };

  isSubmitting = false;
  errorMessage = '';

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  submit(): void {
    if (!this.form.email.trim() || !this.form.password.trim()) {
      this.errorMessage = 'Email and password are required.';
      return;
    }

    this.errorMessage = '';
    this.isSubmitting = true;

    this.authService.login({
      email: this.form.email.trim(),
      password: this.form.password,
    }).subscribe({
      next: (res) => {
        if (!res?.token) {
          this.errorMessage = res?.message || 'Invalid email or password.';
          this.isSubmitting = false;
          return;
        }

        this.router.navigate(['/']);
      },
      error: (err: HttpErrorResponse) => {
        this.errorMessage = err.error?.message || err.error?.Message || err.error?.title || 'Login failed.';
        this.isSubmitting = false;
      },
    });
  }
}
