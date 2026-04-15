import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Student } from '../../services/student';
import { CommonModule } from '@angular/common';
import { ChangeDetectorRef } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-student-grades',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './studen-grade.html'
})
export class StudentGrades implements OnInit {

  grades: any[] = [];
  studentId!: number;
  studentName: string = '';

  constructor(
  private route: ActivatedRoute,
  private studentService: Student,
  private cdr: ChangeDetectorRef,
   private router: Router
) {}

 ngOnInit() {
  this.studentId = Number(this.route.snapshot.paramMap.get('id'));

  // 🔹 نجيب بيانات الطالب
  this.studentService.getStudent(this.studentId)
    .subscribe(student => {
      this.studentName = student.firstName + ' ' + student.lastName;
      this.cdr.detectChanges();
    });

  // 🔹 نجيب الدرجات
  this.studentService.getStudentGrades(this.studentId)
    .subscribe(data => {
      this.grades = data;
      this.cdr.detectChanges();
    });

    
}
goToEditGrades(studentId: number) {
  this.router.navigate(['/edit-grades', studentId]);
}
}