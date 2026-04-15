import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpErrorResponse } from '@angular/common/http';
import { AuthService } from '../../services/auth';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './profile.html',
  styleUrl: './profile.css',
})
export class Profile implements OnInit {
  profile = {
    email: '',
    firstName: '',
    lastName: '',
    userName: '',
    age: 0,
  };

  isLoading = false;
  isSaving = false;
  errorMessage = '';
  successMessage = '';

  constructor(private authService: AuthService) {}

  ngOnInit(): void {
    this.loadProfile();
  }

  loadProfile(): void {
    this.isLoading = true;
    this.errorMessage = '';

    this.authService.getCurrentUser().subscribe({
      next: (data) => {
        this.profile = {
          email: data.email,
          firstName: data.firstName,
          lastName: data.lastName,
          userName: data.userName,
          age: data.age,
        };
        this.isLoading = false;
      },
      error: (err: HttpErrorResponse) => {
        this.errorMessage = err.error?.message || err.error?.title || 'Failed to load profile.';
        this.isLoading = false;
      },
    });
  }

  save(): void {
    this.errorMessage = '';
    this.successMessage = '';

    this.isSaving = true;
    this.authService.updateProfile({
      firstName: this.profile.firstName.trim(),
      lastName: this.profile.lastName.trim(),
      userName: this.profile.userName.trim(),
      age: Number(this.profile.age),
    }).subscribe({
      next: (updated) => {
        this.profile = {
          email: updated.email,
          firstName: updated.firstName,
          lastName: updated.lastName,
          userName: updated.userName,
          age: updated.age,
        };
        this.successMessage = 'Profile updated successfully.';
        this.isSaving = false;
      },
      error: (err: HttpErrorResponse) => {
        this.errorMessage = err.error?.message || err.error?.title || err.error || 'Failed to update profile.';
        this.isSaving = false;
      },
    });
  }
}
