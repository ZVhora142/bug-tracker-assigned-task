import { Routes } from '@angular/router';

import { Login } from './auth/login/login';
import { Register } from './auth/register/register';
import { List } from './bugs/list/list';
import { Add } from './bugs/add/add';
import { Edit } from './bugs/edit/edit';
import { View } from './bugs/view/view';
import { Main } from './dashboard/main/main';
import { PublicDashboard } from './public-dashboard/public-dashboard';
import { AuthGuard } from './auth/auth.guard';
export const routes: Routes = [
  { path: '', redirectTo: 'public-dashboard', pathMatch: 'full' },
  { path:'', component: PublicDashboard},
  { path: 'login', component: Login },
  { path: 'register', component: Register },

  { path: 'bugs', component: List, canActivate:[AuthGuard] },
  { path: 'bugs/add', component: Add, canActivate:[AuthGuard] },
  { path: 'bugs/edit/:id', component: Edit, canActivate:[AuthGuard] },
  { path: 'bugs/view/:id', component: View, canActivate:[AuthGuard] },

  { path: 'dashboard', component: Main, canActivate:[AuthGuard] }
];
