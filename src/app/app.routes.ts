import { Routes } from '@angular/router';
import { authGuard } from './auth/auth.guard';

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    redirectTo: 'login',
  },
  {
    path: 'login',
    loadComponent: () =>
      import('./auth/login.page').then((module) => module.LoginPage),
  },
  {
    path: 'employees',
    canActivateChild: [authGuard],
    children: [
      {
        path: '',
        pathMatch: 'full',
        loadComponent: () =>
          import('./employees/employeeList.page').then(
            (module) => module.EmployeeListPage,
          ),
      },
    //   {
    //     path: 'new',
    //     loadComponent: () =>
    //       import('./employees/add-employee.page').then(
    //         (module) => module.AddEmployeePage,
    //       ),
    //   },
      {
        path: ':id',
        loadComponent: () =>
          import('./employees/employeeDetail.page').then(
            (module) => module.EmployeeDetailPage,
          ),
      },
    ],
  },
  {
    path: '**',
    redirectTo: 'employees',
  },
];