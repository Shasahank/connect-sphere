import { createReducer, on } from '@ngrx/store';
import * as AuthActions from './auth.actions';

export interface AuthState {
  user: any;
  token: string | null;
  isAuthenticated: boolean;
}

export const initialState: AuthState = {
  user: null,
  token: null,
  isAuthenticated: false,
};

export const authReducer = createReducer(
  initialState,

  // 🔥 LOGIN
  on(AuthActions.loginSuccess, (state, { user, token }) => ({
    ...state,
    user,
    token,
    isAuthenticated: true,
  })),

  // 🔥 LOGOUT
  on(AuthActions.logout, () => ({
    user: null,
    token: null,
    isAuthenticated: false,
  })),

  // 🔥 UPDATE USER AFTER PROFILE EDIT
  on(AuthActions.updateAuthUser, (state, { user }) => ({
    ...state,
    user: user,
  })),
);
