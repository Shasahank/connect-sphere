import { createReducer, on } from '@ngrx/store';
import { usersAdapter, initialUsersState } from './users.state';
import * as UsersActions from './users.actions';

export const usersReducer = createReducer(
  initialUsersState,

  on(UsersActions.loadUsers, (state) => ({
    ...state,
    loading: true,
  })),

  on(UsersActions.loadUsersSuccess, (state, { users }) => {
    console.log('REDUCER: USERS STORED', users); // ✅ ADD

    return usersAdapter.setAll(users, {
      ...state,
      loading: false,
    });
  }),
  on(UsersActions.loadUsersFailure, (state) => ({
    ...state,
    loading: false,
  })),

  on(UsersActions.updateUserSuccess, (state, { user }) => ({
    ...state,
    entities: {
      ...state.entities,
      [user.id]: user,
    },
  })),
);
