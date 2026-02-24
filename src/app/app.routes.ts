import { Routes } from '@angular/router';
import { Login } from './futures/login/login';
import { Register } from './futures/register/register';
import { Staff } from './futures/staff/staff';
import { authGuardsGuard } from './guards/auth-guards-guard';

export const routes: Routes = [
  {path: '', component: Login},
  {path: 'register', component: Register},
  {path: 'staff', component: Staff, canActivate: [authGuardsGuard]},

   {path: '**', redirectTo: '' }

];
