import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Catalogue } from './catalogue/catalogue';
import { Commander } from './commander/commander';
import { Login } from './login/login';
import { Admin } from './admin/admin';
import { adminGuard } from './admin.guard';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'catalogue', component: Catalogue },
  { path: 'commander', component: Commander },
  { path: 'login', component: Login },
  { path: 'admin', component: Admin, canActivate: [adminGuard] },
];
