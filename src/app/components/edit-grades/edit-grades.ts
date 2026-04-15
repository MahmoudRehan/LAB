import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Student } from '../../services/student';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-edit-grades',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './edit-grades.html'
})
export class EditGrades implements OnInit {

  grades: any[] = [];
  studentId!: number;

  constructor(
    private route: ActivatedRoute,
    private studentService: Student,
      private cdr: ChangeDetectorRef,
       private router: Router 

  ) {}

  ngOnInit() {
    this.studentId = Number(this.route.snapshot.paramMap.get('id'));

    this.studentService.getStudentGrades(this.studentId)
      .subscribe(data => {
  console.log('EDIT:', data);
   // 👈 مهم
  this.grades = data;
   this.cdr.detectChanges();
});
  }

 saveGrades() {
  this.grades.forEach(g => {
    this.studentService.addOrUpdateGrade(
      this.studentId,
      g.courseId,
      g.grade
    ).subscribe({
      next: () => console.log('Saved OK'),
      error: err => console.error('ERROR:', err)
    });
  });
  alert('Saved!');

  
  this.router.navigate(['/grades', this.studentId]);
}
}