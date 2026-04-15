import { Component } from '@angular/core';
import { Student } from '../../services/student';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-add-student',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './add-student.html'
})
export class AddStudent {

  student: any = {
    firstName: '',
    lastName: '',
    address: '',
    age: 0,
    departmentId: null
  };

  constructor(
    private studentService: Student,
    private router: Router
  ) {}

  save() {
 

  this.studentService.addStudent(this.student).subscribe({
    next: () => {
      alert('Student Added!');
      this.router.navigate(['/']);
    },
    error: err => {
      console.error(err);
      alert('Error adding student (maybe duplicate ID)');
    }
  });
}
}