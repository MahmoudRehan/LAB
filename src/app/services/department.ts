import { HttpClient } from '@angular/common/http';
import { HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class DepartmentService {

  private baseUrl = 'https://localhost:7024/api/Department';

  constructor(private http: HttpClient) {}

  getDepartments() {
    return this.http.get<any[]>(this.baseUrl);
  }

  addDepartment(dept: any) {
    return this.http.post(this.baseUrl, dept);
  }

  updateDepartment(id: number, dept: any) {
    return this.http.put(`${this.baseUrl}/${id}`, dept);
  }

  deleteDepartment(id: number) {
    const idParam = new HttpParams().set('id', id.toString());

    return this.http.delete(this.baseUrl, { params: idParam });
  }
}