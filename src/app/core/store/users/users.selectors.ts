import { createFeatureSelector, createSelector } from '@ngrx/store';
import { UsersState, usersAdapter } from './users.state';

export const selectUsersState = createFeatureSelector<UsersState>('users');

const { selectAll, selectEntities } = usersAdapter.getSelectors();

export const selectAllUsers = createSelector(selectUsersState, selectAll);

export const selectUserEntities = createSelector(selectUsersState, (state) => {
  console.log('SELECTOR: USERS ENTITIES', state.entities); // ✅ ADD
  return state.entities;
});
