import { Routes } from '@angular/router';
import { Register } from '../Authentification/register/register';
import { Login } from './pages/login/login';
import { PublicLayout } from './shared/public-layout/public-layout';
import { Home } from './pages/home/home';
import { About } from './pages/about/about';
import { Projects } from './pages/projects/projects';
import { Contact } from './pages/contact/contact';

import { AdminLayout } from './pages/admin/admin-layout/admin-layout';
import { AdminOverview } from './pages/admin/admin-overview/admin-overview';
import { AdminUsers } from './pages/admin/admin-users/admin-users';
import { AdminProjects } from './pages/admin/admin-projects/admin-projects';
import { AdminTransactions } from './pages/admin/admin-transactions/admin-transactions';
import { AdminReports } from './pages/admin/admin-reports/admin-reports';
import { AdminSettings } from './pages/admin/admin-settings/admin-settings';

export const routes: Routes = [
  {
    path: '',
    component: PublicLayout,
    children: [
      { path: '', component: Home },
      { path: 'home', component: Home },
      { path: 'about', component: About },
      { path: 'projects', component: Projects },
      { path: 'contact', component: Contact },
    ],
  },

  // Authentication pages
  { path: 'register', component: Register },
  { path: 'login', component: Login },

  // Admin dashboard
  {
    path: 'admin',
    component: AdminLayout,
    children: [
      { path: '', pathMatch: 'full', redirectTo: 'dashboard' },
      { path: 'dashboard', component: AdminOverview },
      { path: 'users', component: AdminUsers },
      { path: 'projects', component: AdminProjects },
      { path: 'transactions', component: AdminTransactions },
      { path: 'reports', component: AdminReports },
      { path: 'settings', component: AdminSettings },
    ],
  },

  // Default redirect
  { path: '**', redirectTo: '' },
];