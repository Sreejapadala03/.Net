
import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Student } from '../models/student';

@Component({
  selector: 'app-student-card',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './student-card.html',
  styleUrl: './student-card.css'
})
export class StudentCard {

  @Input() student!: Student;

}
