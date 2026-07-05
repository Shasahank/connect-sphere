import { Injectable, inject } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import * as UsersActions from './users.actions';
import * as AuthActions from '../auth/auth.actions';
import { ApiService } from '../../services/api';
import { mergeMap, map, catchError, of } from 'rxjs';

@Injectable()
export class UsersEffects {
  private actions$ = inject(Actions);
  private api = inject(ApiService);

  // 🔥 LOAD USERS
  loadUsers$ = createEffect(() =>
    this.actions$.pipe(
      ofType(UsersActions.loadUsers),
      mergeMap(() => {
        console.log('EFFECT: LOAD USERS TRIGGERED');

        return this.api.getUsers().pipe(
          map((users) => {
            console.log('API USERS RESPONSE:', users);
            return UsersActions.loadUsersSuccess({ users });
          }),
          catchError(() => {
            console.log('USERS API FAILED');
            return of(UsersActions.loadUsersFailure());
          }),
        );
      }),
    ),
  );

  // 🔥 UPDATE USER (FIXED)
  updateUser$ = createEffect(() =>
    this.actions$.pipe(
      ofType(UsersActions.updateUser),
      mergeMap((action) => {
        console.log('EFFECT: UPDATE USER TRIGGERED', action.user);

        return this.api.updateUser(action.user).pipe(
          mergeMap(() => {
            console.log('API UPDATE SUCCESS');

            return [
              UsersActions.updateUserSuccess({ user: action.user }),
              AuthActions.updateAuthUser({ user: action.user }), // 🔥 KEY FIX
            ];
          }),
          catchError(() => {
            console.log('API UPDATE FAILED');
            return of(UsersActions.updateUserFailure());
          }),
        );
      }),
    ),
  );
}
