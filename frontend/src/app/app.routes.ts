import { Routes } from '@angular/router';
import { MsalGuard } from '@azure/msal-angular';
import { MainLayout } from './shared/main-layout/main-layout';
import { EmployeeList } from './features/employees/employee-list/employee-list';
import { EmployeeForm } from './features/employees/employee-form/employee-form';

export const routes: Routes = [
  {
    path: '',
    component: MainLayout,
    children: [
      { path: '', pathMatch: 'full', redirectTo: 'employees' },
      { path: 'employees', component: EmployeeList, canActivate: [MsalGuard] },
      { path: 'employees/new', component: EmployeeForm, canActivate: [MsalGuard] },
      { path: 'employees/:id/edit', component: EmployeeForm, canActivate: [MsalGuard] },
    ],
  },
];
