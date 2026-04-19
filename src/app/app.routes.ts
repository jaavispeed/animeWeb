import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./components/home/home').then((m) => m.Home),
  },
  {
    path: 'dragon-ball',
    loadComponent: () => import('./components/dragon-ball/dragon-ball').then((m) => m.DragonBall),
  },
];
