
import { Routes } from '@angular/router';

import { Login } from './login/login';
import { AdminDashboard } from './admin-dashboard/admin-dashboard';
import { EmployeeDashboard } from './employee-dashboard/employee-dashboard';
import { EmployeeList } from './employee-list/employee-list';
import { Unauthorized } from './unauthorized/unauthorized';

import { authGuard } from './guards/auth-guard';

export const routes: Routes = [

  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full'
  },

  {
    path: 'login',
    component: Login
  },

  {
    path: 'admin/dashboard',
    component: AdminDashboard,
    canActivate: [authGuard],
    data: { role: 'ADMIN' }
  },

  {
    path: 'admin/employees',
    component: EmployeeList,
    canActivate: [authGuard],
    data: { role: 'ADMIN' }
  },

  {
    path: 'employee/dashboard',
    component: EmployeeDashboard,
    canActivate: [authGuard],
    data: { role: 'EMPLOYEE' }
  },

  {
    path: 'unauthorized',
    component: Unauthorized
  },

  {
    path: '**',
    redirectTo: 'login'
  }

];
