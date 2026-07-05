import { Routes } from '@angular/router';
import { Login } from './features/auth/pages/login/login';
import { Signup } from './features/auth/pages/signup/signup';
import { Feed } from './features/feed/pages/feed/feed';
import { authGuard } from './core/guards/auth-guard';
import { ProfileEdit } from './features/profile/pages/profile-edit/profile-edit';

export const routes: Routes = [
  { path: '', redirectTo: 'feed', pathMatch: 'full' },

  { path: 'login', component: Login },
  { path: 'signup', component: Signup },

  {
    path: 'feed',
    component: Feed,
    canActivate: [authGuard],
  },
  {
    path: 'profile/edit',
    component: ProfileEdit,
    canActivate: [authGuard], // ✅ REQUIRED
  },
  {
    path: 'messages',
    loadComponent: () =>
      import('./features/messages/pages/messages/messages').then((m) => m.Messages),
    canActivate: [authGuard],
  },
];
