import { Routes } from '@angular/router';
import { Students } from './components/students/students';
import { StudentGrades } from './components/studen-grade/studen-grade';
import { EditGrades } from './components/edit-grades/edit-grades';
import { EditStudent } from './components/edit-student/edit-student';
import { AddStudent } from './components/add-student/add-student';
import { Departments } from './components/departments/departments';
import { AddDepartment } from './components/add-department/add-department';
import { EditDepartment } from './components/edit-department/edit-department';
import { Courses } from './components/courses/courses';
import { AddCourse } from './components/add-course/add-course';
import { EditCourse } from './components/edit-course/edit-course';
import { Login } from './components/login/login';
import { Register } from './components/register/register';
import { Profile } from './components/profile/profile';
import { authGuard } from './auth.guard';
export const routes: Routes = [
  { path: '', component: Students, canActivate: [authGuard] },
  { path: 'login', component: Login },
  { path: 'register', component: Register },
  { path: 'profile', component: Profile, canActivate: [authGuard] },
  { path: 'grades/:id', component: StudentGrades, canActivate: [authGuard] },
  { path: 'edit-grades/:id', component: EditGrades, canActivate: [authGuard] },
  { path: 'edit-student/:id', component: EditStudent, canActivate: [authGuard] },
  { path: 'add-student', component: AddStudent, canActivate: [authGuard] },
  { path: 'departments', component: Departments, canActivate: [authGuard] },
  { path: 'add-department', component: AddDepartment, canActivate: [authGuard] },
  { path: 'edit-department/:id', component: EditDepartment, canActivate: [authGuard] },
  { path: 'courses', component: Courses, canActivate: [authGuard] },
  { path: 'add-course', component: AddCourse, canActivate: [authGuard] },
  { path: 'edit-course/:id', component: EditCourse, canActivate: [authGuard] },
  { path: '**', redirectTo: '' },
];
