import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { DepartmentService } from '../../services/department';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-edit-department',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './edit-department.html'
})
export class EditDepartment implements OnInit {

  department: any = {};
  id!: number;

  constructor(
    private route: ActivatedRoute,
    private service: DepartmentService,
    private router: Router
  ) {}

  ngOnInit() {
    this.id = Number(this.route.snapshot.paramMap.get('id'));

    this.service.getDepartments()
      .subscribe(data => {
        this.department = data.find(d => d.deptId == this.id);
      });
  }

  update() {
    this.service.updateDepartment(this.id, this.department)
      .subscribe(() => {
        this.router.navigate(['/departments']);
      });
  }
}