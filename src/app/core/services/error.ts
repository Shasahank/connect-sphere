import { Injectable, inject } from '@angular/core';
import { Router } from '@angular/router';
import { Store } from '@ngrx/store';
import * as AuthActions from '../store/auth/auth.actions';

@Injectable({
  providedIn: 'root',
})
export class ErrorService {
  private router = inject(Router);
  private store = inject(Store);

  handleError(status: number, error: any) {
    console.log('ERROR SERVICE:', status);

    switch (status) {
      case 401:
        console.log('SESSION EXPIRED → LOGOUT');

        this.store.dispatch(AuthActions.logout());
        this.router.navigate(['/login']);
        break;

      case 404:
        console.log('NOT FOUND ERROR');
        break;

      case 500:
        console.log('SERVER ERROR');
        break;

      default:
        console.log('UNKNOWN ERROR');
    }
  }
}
