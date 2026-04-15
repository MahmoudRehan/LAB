import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Student } from '../../services/student';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DepartmentService } from '../../services/department';
import { HttpErrorResponse } from '@angular/common/http';
@Component({
  selector: 'app-edit-student',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './edit-student.html'
})
export class EditStudent implements OnInit {

  student: any = {};
  studentId!: number;
  departments: any[] = [];
  errorMessage = '';
  isSaving = false;

  constructor(
    private route: ActivatedRoute,
    private studentService: Student,
    private router: Router,
      private deptService: DepartmentService // 👈 جديد

  ) {}
  ngOnInit() {
    this.studentId = Number(this.route.snapshot.paramMap.get('id'));

    this.deptService.getDepartments().subscribe(depts => {
      this.departments = depts;

      this.studentService.getStudent(this.studentId)
        .subscribe(data => {
          this.student = data;

          if (!this.student.departmentId && data.departmentName) {
            const dept = this.departments.find(d => d.deptName === data.departmentName);
            if (dept) {
              this.student.departmentId = dept.deptId;
            }
          }
        });
    });
  }

  save() {
    const departmentId = Number(this.student.departmentId);
    const selectedDepartment = this.departments.find(d => d.deptId === departmentId);

    const payload = {
      id: this.student.id,
      firstName: (this.student.firstName || '').trim(),
      lastName: (this.student.lastName || '').trim(),
      address: (this.student.address || '').trim(),
      age: Number(this.student.age),
      departmentId,
      departmentName: selectedDepartment?.deptName || this.student.departmentName || '',
      supervisorSsn: this.student.supervisorSsn ?? null,
      supervisor: this.student.supervisor ?? 'N/A'
    };

    this.errorMessage = '';
    this.isSaving = true;

    this.studentService.updateStudent(this.studentId, payload)
      .subscribe({
        next: () => {
          alert('Updated!');
          this.router.navigate(['/']);
        },
        error: (err: HttpErrorResponse) => {
          const validationErrors = err.error?.errors;
          if (validationErrors) {
            const details = Object.values(validationErrors)
              .flat()
              .join(' | ');
            this.errorMessage = details || err.error?.title || 'Update failed.';
          } else {
            this.errorMessage = err.error?.message || err.error?.title || 'Update failed.';
          }
          this.isSaving = false;
        }
      });
  }

}