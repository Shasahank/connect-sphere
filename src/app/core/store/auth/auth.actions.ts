import { createAction, props } from '@ngrx/store';

export const loginSuccess = createAction(
  '[Auth] Login Success',
  props<{ user: any; token: string }>(),
);

export const logout = createAction('[Auth] Logout');

// 🔥 ADD THIS (STEP 5 FIX)
export const updateAuthUser = createAction('[Auth] Update Auth User', props<{ user: any }>());
