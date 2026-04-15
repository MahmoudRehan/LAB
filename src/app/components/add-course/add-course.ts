import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { CourseService } from '../../services/course';
import { DepartmentService } from '../../services/department';

@Component({
  selector: 'app-add-course',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './add-course.html',
  styleUrl: './add-course.css',
})
export class AddCourse implements OnInit {
  courseName = '';
  departments: Array<{ deptId: number; deptName: string }> = [];
  selectedDepartmentIds: number[] = [];
  errorMessage = '';
  isSaving = false;

  constructor(
    private courseService: CourseService,
    private departmentService: DepartmentService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.departmentService.getDepartments().subscribe({
      next: (data) => {
        this.departments = data;
      },
      error: (err) => {
        console.error('Failed to load departments', err);
      },
    });
  }

  toggleDepartment(deptId: number, checked: boolean): void {
    if (checked) {
      if (!this.selectedDepartmentIds.includes(deptId)) {
        this.selectedDepartmentIds.push(deptId);
      }
      return;
    }

    this.selectedDepartmentIds = this.selectedDepartmentIds.filter((id) => id !== deptId);
  }

  save(): void {
    const name = this.courseName.trim();

    if (!name) {
      this.errorMessage = 'Course name is required.';
      return;
    }

    if (this.selectedDepartmentIds.length === 0) {
      this.errorMessage = 'Select at least one department.';
      return;
    }

    this.errorMessage = '';
    this.isSaving = true;

    this.courseService.addCourse({
      name,
      departmentIds: this.selectedDepartmentIds,
    }).subscribe({
      next: () => {
        this.router.navigate(['/courses']);
      },
      error: (err) => {
        this.errorMessage = err.error?.message || err.error?.title || 'Failed to add course.';
        this.isSaving = false;
      },
    });
  }
}
