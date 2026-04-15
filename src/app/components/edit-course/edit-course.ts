import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { CourseService } from '../../services/course';
import { DepartmentService } from '../../services/department';

@Component({
  selector: 'app-edit-course',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './edit-course.html',
  styleUrl: './edit-course.css',
})
export class EditCourse implements OnInit {
  id!: number;
  courseName = '';
  departments: Array<{ deptId: number; deptName: string }> = [];
  selectedDepartmentIds: number[] = [];
  errorMessage = '';
  isSaving = false;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private courseService: CourseService,
    private departmentService: DepartmentService
  ) {}

  ngOnInit(): void {
    this.id = Number(this.route.snapshot.paramMap.get('id'));

    this.departmentService.getDepartments().subscribe({
      next: (depts) => {
        this.departments = depts;

        this.courseService.getCourseById(this.id).subscribe({
          next: (course: any) => {
            this.courseName = (course?.name ?? course?.Name ?? '').trim();

            const rawDepartments = Array.isArray(course?.departments)
              ? course.departments
              : Array.isArray(course?.Departments)
                ? course.Departments
                : Array.isArray(course?.departments?.$values)
                  ? course.departments.$values
                  : Array.isArray(course?.Departments?.$values)
                    ? course.Departments.$values
                    : [];

            this.selectedDepartmentIds = rawDepartments
              .map((d: any) => Number(d?.deptId ?? d?.DeptId))
              .filter((id: number) => Number.isInteger(id) && id > 0);
          },
          error: (err) => {
            this.errorMessage = err.error?.message || err.error?.title || 'Failed to load course.';
          },
        });
      },
      error: (err) => {
        this.errorMessage = err.error?.message || err.error?.title || 'Failed to load departments.';
      },
    });
  }

  isSelected(deptId: number): boolean {
    return this.selectedDepartmentIds.includes(deptId);
  }

  toggleDepartment(deptId: number, checked: boolean): void {
    deptId = Number(deptId);
    if (!Number.isInteger(deptId) || deptId <= 0) {
      return;
    }

    if (checked) {
      if (!this.selectedDepartmentIds.includes(deptId)) {
        this.selectedDepartmentIds.push(deptId);
      }
      return;
    }

    this.selectedDepartmentIds = this.selectedDepartmentIds.filter((id) => id !== deptId);
  }

  update(): void {
    const name = this.courseName.trim();
    const departmentIds = [...new Set(
      this.selectedDepartmentIds
        .map((id) => Number(id))
        .filter((id) => Number.isInteger(id) && id > 0)
    )];

    if (!name) {
      this.errorMessage = 'Course name is required.';
      return;
    }

    if (departmentIds.length === 0) {
      this.errorMessage = 'Select at least one department.';
      return;
    }

    this.errorMessage = '';
    this.isSaving = true;

    this.courseService.updateCourse(this.id, {
      name,
      departmentIds,
    }).subscribe({
      next: () => {
        this.router.navigate(['/courses']);
      },
      error: (err) => {
        const details = err.error?.errors
          ? Object.values(err.error.errors).flat().join(' | ')
          : '';
        this.errorMessage = details || err.error?.message || err.error?.title || 'Failed to update course.';
        this.isSaving = false;
      },
    });
  }
}
