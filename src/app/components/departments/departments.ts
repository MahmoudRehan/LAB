import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { Department } from '../../Models/department.model';
import { DepartmentService } from '../../services/department';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-departments',
  imports: [CommonModule, RouterLink],
  templateUrl: './departments.html',
  styleUrl: './departments.css',
})
export class Departments implements OnInit {

  departments: Department[] = [];
  errorMessage = '';

  constructor(private departmentService: DepartmentService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit() {
    this.departmentService.getDepartments()
      .subscribe((data: Department[]) => {
        this.departments = data;
         console.log("Departments:", data);
          this.cdr.detectChanges();
      });
  }

  deleteDepartment(id: number) {
  if (confirm('Are you sure?')) {
    this.errorMessage = '';
    this.departmentService.deleteDepartment(id)
      .subscribe({
        next: () => {
          this.departments = this.departments.filter(d => d.deptId !== id);
        },
        error: (err) => {
          const details = err.error?.errors
            ? Object.values(err.error.errors).flat().join(' | ')
            : '';
          this.errorMessage = details || err.error?.message || err.error?.title || 'Delete department failed.';
          console.error('Delete department failed:', err);
        }
      });
  }
}
}