import { Injectable } from '@angular/core';
import { IStudent } from '../Models/IStudent';
import { HttpClient } from '@angular/common/http';
import { HttpParams } from '@angular/common/http';


@Injectable({
  providedIn: 'root',
})

export class Student {

  private baseUrl = 'https://localhost:7024/api/Student';

  constructor(private http: HttpClient) { }

  getStudents(name: string = '', page: number = 1) {
    return this.http.get<IStudent[]>(
      `${this.baseUrl}?name=${name}&page=${page}`
    );
  }

  getStudentGrades(studentId: number) {
  return this.http.get<any[]>(
    `https://localhost:7024/api/Student/student/${studentId}/grades`
  );
}

getStudent(id: number) {
  return this.http.get<any>(
    `https://localhost:7024/api/Student/${id}`
  );
}

addOrUpdateGrade(studentId: number, courseId: number, grade: number) {
  const params = new HttpParams()
    .set('studentId', studentId.toString())
    .set('courseId', courseId.toString())
    .set('grade', grade.toString());

  return this.http.post(
    `https://localhost:7024/api/Course/add-course-grade`,
    null, // 👈 مهم جدًا
    { params }
  );
}
updateStudent(id: number, student: any) {
  return this.http.put(
    `https://localhost:7024/api/Student/${id}`,
    student
  );
}
deleteStudent(id: number) {
  return this.http.delete(
    `https://localhost:7024/api/Student/${id}`
  );
}
addStudent(student: any) {
  return this.http.post(
    `https://localhost:7024/api/Student`,
    student
  );
}
}
