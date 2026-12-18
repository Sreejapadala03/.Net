
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './admin-dashboard.html',
  styleUrl: './admin-dashboard.css'
})
export class AdminDashboard {

  employees = [
    { id: 1, name: 'Sreeja', email: 'sreeja@gmail.com', department: 'IT' },
    { id: 2, name: 'Rahul', email: 'rahul@gmail.com', department: 'HR' },
    { id: 3, name: 'Priya', email: 'priya@gmail.com', department: 'Finance' },
    { id: 4, name: 'Arjun', email: 'arjun@gmail.com', department: 'IT' },
    { id: 5, name: 'Sneha', email: 'sneha@gmail.com', department: 'Marketing' }
  ];

  get totalEmployees() {
    return this.employees.length;
  }

  addEmployee() {
    alert('Add Employee functionality can be implemented here.');
  }

  editEmployee(employee: any) {
    alert('Edit Employee: ' + employee.name);
  }

  deleteEmployee(id: number) {
    this.employees = this.employees.filter(emp => emp.id !== id);
  }
}
