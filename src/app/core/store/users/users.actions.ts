import { createAction, props } from '@ngrx/store';
import { User } from './users.state';

// 🔥 LOAD USERS
export const loadUsers = createAction('[Users] Load Users');

export const loadUsersSuccess = createAction(
  '[Users] Load Users Success',
  props<{ users: User[] }>(),
);

export const loadUsersFailure = createAction('[Users] Load Users Failure');

// 🔥 UPDATE USER (STEP 4)
export const updateUser = createAction('[Users] Update User', props<{ user: User }>());

export const updateUserSuccess = createAction(
  '[Users] Update User Success',
  props<{ user: User }>(),
);

export const updateUserFailure = createAction('[Users] Update User Failure');
