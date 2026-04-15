import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { CourseService } from '../../services/course';
import { Course } from '../../Models/course.model';

@Component({
  selector: 'app-courses',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './courses.html',
  styleUrl: './courses.css',
})
export class Courses implements OnInit {
  courses: Course[] = [];

  constructor(
    private courseService: CourseService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.loadCourses();
     
  }

  loadCourses(): void {
    this.courseService.getCourses().subscribe({
      next: (data: any) => {
        const rawCourses = Array.isArray(data)
          ? data
          : Array.isArray(data?.$values)
            ? data.$values
            : [];

        this.courses = rawCourses.map((c: any) => ({
          id: c.id ?? c.Id,
          name: c.name ?? c.Name,
          departments: Array.isArray(c.departments)
            ? c.departments
            : Array.isArray(c.Departments)
              ? c.Departments
              : Array.isArray(c.departments?.$values)
                ? c.departments.$values
                : Array.isArray(c.Departments?.$values)
                  ? c.Departments.$values
                  : [],
        }));

        console.log('COURSES:', this.courses);
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error('Failed to load courses', err);
      },
    });
  }

  deleteCourse(id: number): void {
    if (!confirm('Are you sure you want to delete this course?')) {
      return;
    }

    this.courseService.deleteCourse(id).subscribe({
      next: () => {
        this.courses = this.courses.filter((c) => c.id !== id);
      },
      error: (err) => {
        console.error('Failed to delete course', err);
      },
    });
  }

}
