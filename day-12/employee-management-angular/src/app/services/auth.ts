
import { Injectable } from '@angular/core';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class Auth {

  constructor(private router: Router) {}

  login(email: string, password: string): boolean {

    let role = '';

    if (email === 'admin@gmail.com' && password === 'Admin@123') {
      role = 'ADMIN';
    }
    else if (email === 'employee@gmail.com' && password === 'Employee@123') {
      role = 'EMPLOYEE';
    }

    if (role) {
      const user = {
        email: email,
        role: role
      };

      localStorage.setItem('loggedUser', JSON.stringify(user));

      if (role === 'ADMIN') {
        this.router.navigate(['/admin/dashboard']);
      }
      else {
        this.router.navigate(['/employee/dashboard']);
      }

      return true;
    }

    return false;
  }

  getUser() {
    const user = localStorage.getItem('loggedUser');
    return user ? JSON.parse(user) : null;
  }

  getRole(): string | null {
    const user = this.getUser();
    return user ? user.role : null;
  }

  isLoggedIn(): boolean {
    return this.getUser() !== null;
  }

  logout() {
    localStorage.removeItem('loggedUser');
    this.router.navigate(['/login']);
  }
}
