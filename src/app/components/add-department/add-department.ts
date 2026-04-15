import { Component } from '@angular/core';
import { DepartmentService } from '../../services/department';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-add-department',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './add-department.html'
})
export class AddDepartment {

 department = {
  deptId: 0,
  deptName: '',
  deptDesc: '',
  deptLocation: '',
  courses: [],   
  studentsCount: 0 
};

  constructor(
    private service: DepartmentService,
    private router: Router
  ) {}save() {
  console.log('DATA SENT:', this.department); // 👈 مهم

  this.service.addDepartment(this.department)
    .subscribe({
      next: (res) => {
        console.log('SUCCESS', res);
        this.router.navigate(['/departments']);
      },
      error: (err) => {
        console.error('ERROR', err);
      }
    });
}
}