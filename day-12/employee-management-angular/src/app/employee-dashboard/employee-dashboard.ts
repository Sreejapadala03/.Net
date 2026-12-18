
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Auth } from '../services/auth';

@Component({
  selector: 'app-employee-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './employee-dashboard.html',
  styleUrl: './employee-dashboard.css'
})
export class EmployeeDashboard {

  user: any;

  constructor(private auth: Auth) {
    this.user = this.auth.getUser();
  }

  employee = {
    name: 'Rahul',
    email: 'employee@gmail.com',
    department: 'IT Department',
    designation: 'Software Developer',
    employeeId: 'EMP101',
    phone: '9876543210'
  };

  tasks = [
    { id: 1, name: 'Complete Angular Assignment', status: 'Completed' },
    { id: 2, name: 'Develop Login Page', status: 'In Progress' },
    { id: 3, name: 'Create Employee Dashboard', status: 'Pending' },
    { id: 4, name: 'Test Application', status: 'Pending' },
    { id: 5, name: 'Submit Project', status: 'In Progress' }
  ];

}
