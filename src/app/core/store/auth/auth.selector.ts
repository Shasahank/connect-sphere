import { createFeatureSelector, createSelector } from '@ngrx/store';

// adjust if your state name differs
export interface AuthState {
  user: any;
  token: string | null;
  isAuthenticated: boolean;
}

// 🔥 feature selector
export const selectAuthState = createFeatureSelector<AuthState>('auth');

// 🔥 get user
export const selectUser = createSelector(selectAuthState, (state) => {
  console.log('AUTH SELECTOR USER:', state.user);
  return state.user;
});

// 🔥 optional (good practice)
export const selectIsAuthenticated = createSelector(
  selectAuthState,
  (state) => state.isAuthenticated,
);
