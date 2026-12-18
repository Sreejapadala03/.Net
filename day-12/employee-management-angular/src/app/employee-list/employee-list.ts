
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-employee-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './employee-list.html',
  styleUrl: './employee-list.css'
})
export class EmployeeList {

  employees = [
    { id: 1, name: 'Sreeja', email: 'sreeja@gmail.com', department: 'IT' },
    { id: 2, name: 'Rahul', email: 'rahul@gmail.com', department: 'HR' },
    { id: 3, name: 'Priya', email: 'priya@gmail.com', department: 'Finance' },
    { id: 4, name: 'Arjun', email: 'arjun@gmail.com', department: 'IT' },
    { id: 5, name: 'Sneha', email: 'sneha@gmail.com', department: 'Marketing' }
  ];

}
