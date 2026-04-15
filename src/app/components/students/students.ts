import { Component, OnInit } from '@angular/core';
import { IStudent } from '../../Models/IStudent';
import { Student } from '../../services/student';
import { CommonModule } from '@angular/common';
import { ChangeDetectorRef } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-students',
  imports: [CommonModule],
  templateUrl: './students.html',
  styleUrl: './students.css',
})
export class Students implements OnInit {
  
  students: IStudent[] = [];
   selectedStudentId: number | null = null;
  grades: any[] = [];

  constructor(private studentService: Student, 
     private cdr: ChangeDetectorRef,
    private router: Router
  ) {}

  ngOnInit() {
    this.studentService.getStudents().subscribe(data => {
      console.log(data); 
      this.students = data;
      this.cdr.detectChanges();
    });

  }

  goToGrades(studentId: number) {
  this.router.navigate(['/grades', studentId]);

  }

  goToEditGrades(studentId: number) {
  this.router.navigate(['/edit-grades', studentId]);
}

goToUpdate(studentId: number) {
  this.router.navigate(['/edit-student', studentId]);
}

deleteStudent(id: number) {
  if (confirm('Are you sure you want to delete?')) {
    this.studentService.deleteStudent(id).subscribe({
      next: () => {
        // احذف من ال UI
        this.students = this.students.filter(s => s.id !== id);
      },
      error: err => console.error(err)
    });
  }
}

goToAddStudent() {
  this.router.navigate(['/add-student']);
}

}
