import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    title: 'Tarun Kumar Babbar — AI QA Architect',
    loadComponent: () => import('./pages/home/home').then((m) => m.Home),
  },
  {
    path: 'about',
    title: 'About — Tarun Kumar Babbar',
    loadComponent: () => import('./pages/about/about').then((m) => m.About),
  },
  {
    path: 'apps',
    title: 'AI Apps — Tarun Kumar Babbar',
    loadComponent: () => import('./pages/apps/apps').then((m) => m.Apps),
  },
  {
    path: 'skills',
    title: 'Skills — Tarun Kumar Babbar',
    loadComponent: () => import('./pages/skills/skills').then((m) => m.Skills),
  },
  {
    path: 'career',
    title: 'Career — Tarun Kumar Babbar',
    loadComponent: () => import('./pages/career/career').then((m) => m.Career),
  },
  {
    path: 'interests',
    title: 'Interests — Tarun Kumar Babbar',
    loadComponent: () => import('./pages/interests/interests').then((m) => m.Interests),
  },
  {
    path: 'contact',
    title: 'Contact — Tarun Kumar Babbar',
    loadComponent: () => import('./pages/contact/contact').then((m) => m.Contact),
  },
  { path: '**', redirectTo: '' },
];
