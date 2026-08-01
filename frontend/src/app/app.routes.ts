import { Routes } from '@angular/router';
import { MainLayout } from './shared/main-layout/main-layout';
import { EmployeeList } from './features/employees/employee-list/employee-list';
import { EmployeeForm } from './features/employees/employee-form/employee-form';

export const routes: Routes = [
  {
    path: '',
    component: MainLayout,
    children: [
      { path: '', pathMatch: 'full', redirectTo: 'employees' },
      { path: 'employees', component: EmployeeList },
      { path: 'employees/new', component: EmployeeForm },
      { path: 'employees/:id/edit', component: EmployeeForm },
    ],
  },
];
