import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Course } from '../Models/course.model';

@Injectable({
  providedIn: 'root'
})
export class CourseService {
  private baseUrl = 'https://localhost:7024/api/Course';

  constructor(private http: HttpClient) {}

  getCourses(): Observable<Course[]> {
    return this.http.get<Course[]>(this.baseUrl);
  }

  getCourseById(id: number): Observable<Course> {
    return this.http.get<Course>(`${this.baseUrl}/${id}`);
  }

  addCourse(payload: { name: string; departmentIds: number[] }) {
    return this.http.post(this.baseUrl, {
      Name: payload.name,
      DepartmentIds: payload.departmentIds,
    });
  }

  updateCourse(id: number, payload: { name: string; departmentIds: number[] }) {
    return this.http.put(`${this.baseUrl}/${id}`, {
      Name: payload.name,
      DepartmentIds: payload.departmentIds,
    });
  }

  deleteCourse(id: number) {
    return this.http.delete(`${this.baseUrl}/${id}`);
  }
}
