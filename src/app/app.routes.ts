
import { Routes } from '@angular/router';
import { Register } from '../Authentification/register/register';
import { Login } from './pages/login/login';
import { PublicLayout } from './shared/public-layout/public-layout';
import { Home } from './pages/home/home';
import { About } from './pages/about/about';
import { Projects } from './pages/projects/projects';
import { Contact } from './pages/contact/contact';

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

  // Default redirect
  { path: '**', redirectTo: '' },
];
