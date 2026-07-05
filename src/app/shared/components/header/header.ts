import { Component, inject, signal } from '@angular/core';
import { NavigationEnd, Router, RouterLink } from '@angular/router';
import { filter } from 'rxjs';
import { AuthService } from '../../../core/services/auth';

// NgRx
import { Store } from '@ngrx/store';
import * as AuthActions from '../../../core/store/auth/auth.actions';
import { NotificationService } from '../../../core/services/notification';

// 🔥 Notification Service

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './header.html',
  styleUrls: ['./header.scss'], // ✅ FIX (plural)
})
export class Header {
  private router = inject(Router);
  private store = inject(Store);
  private authService = inject(AuthService);
  private notificationService = inject(NotificationService);

  showNav = signal(true);

  // 🔥 Notifications state
  notifications = signal<any[]>([]);
  showDropdown = signal(false);

  constructor() {
    // 🔥 route based nav visibility
    this.router.events
      .pipe(filter((event) => event instanceof NavigationEnd))
      .subscribe((event: any) => {
        const url = event.url;

        if (url.includes('login') || url.includes('signup')) {
          this.showNav.set(false);
        } else {
          this.showNav.set(true);
        }
      });

    // 🔥 listen to notifications
    this.notificationService.notifications$.subscribe((n) => {
      console.log('HEADER RECEIVED:', n);

      this.notifications.update((prev) => [n, ...prev]);
    });
  }

  toggleDropdown() {
    this.showDropdown.update((v) => !v);
  }

  logout() {
    this.store.dispatch(AuthActions.logout());
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}
