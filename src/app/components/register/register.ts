import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth';
import { HttpErrorResponse } from '@angular/common/http';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './register.html',
  styleUrl: './register.css',
})
export class Register {
  form = {
    firstName: '',
    lastName: '',
    userName: '',
    email: '',
    age: 20,
    password: '',
    confirmPassword: '',
  };

  isSubmitting = false;
  errorMessage = '';

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  submit(): void {
    if (!this.form.firstName.trim() || !this.form.lastName.trim() || !this.form.userName.trim() || !this.form.email.trim() || !this.form.password) {
      this.errorMessage = 'Please fill all required fields.';
      return;
    }

    if (this.form.password !== this.form.confirmPassword) {
      this.errorMessage = 'Password and confirm password do not match.';
      return;
    }

    this.errorMessage = '';
    this.isSubmitting = true;

    this.authService.register({
      firstName: this.form.firstName.trim(),
      lastName: this.form.lastName.trim(),
      userName: this.form.userName.trim(),
      email: this.form.email.trim(),
      age: Number(this.form.age),
      password: this.form.password,
      confirmPassword: this.form.confirmPassword,
    }).subscribe({
      next: (res) => {
        if (!res?.token) {
          this.errorMessage = res?.message || 'Register failed.';
          this.isSubmitting = false;
          return;
        }

        this.router.navigate(['/']);
      },
      error: (err: HttpErrorResponse) => {
        // Your backend may return 400 with token due to controller success-check logic.
        const fallbackToken = err.error?.token ?? err.error?.Token;
        if (fallbackToken) {
          this.authService.setSession({
            token: fallbackToken,
            email: err.error?.email ?? err.error?.Email,
            userName: err.error?.userName ?? err.error?.UserName,
            roles: err.error?.roles ?? err.error?.Roles,
            expiration: err.error?.expiration ?? err.error?.Expiration,
            message: err.error?.message ?? err.error?.Message,
          });
          this.router.navigate(['/']);
          return;
        }

        const details = err.error?.errors
          ? Object.values(err.error.errors).flat().join(' | ')
          : '';
        this.errorMessage = details || err.error?.message || err.error?.Message || err.error?.title || 'Register failed.';
        this.isSubmitting = false;
      },
    });
  }
}
