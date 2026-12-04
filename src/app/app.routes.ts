import { Routes } from '@angular/router';
import { Register } from '../Authentification/register/register';
import { PublicLayout } from './shared/public-layout/public-layout';
import { Home } from './pages/home/home';

export const routes: Routes = [
  {
    path: '',
    component: PublicLayout,
    children: [
      { path: '', component: Home },
      { path: 'home', component: Home },
    ],
  },
  { path: 'register', component: Register },
];