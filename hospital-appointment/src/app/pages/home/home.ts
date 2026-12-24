
import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home {
  hospitalName = 'Care & Cure Hospital';

  description = 'Your health is our priority. We provide quality healthcare with experienced doctors, modern facilities and compassionate care.';

  hospitalImage = 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=1200';

  constructor(private router: Router) {}

  bookAppointment(): void {
    this.router.navigate(['/appointments']);
  }
}
