import { createEntityAdapter, EntityState } from '@ngrx/entity';

export interface User {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  avatar: string;
}

export interface UsersState extends EntityState<User> {
  loading: boolean;
}

export const usersAdapter = createEntityAdapter<User>({
  selectId: (user) => user.id,
});

export const initialUsersState: UsersState = usersAdapter.getInitialState({
  loading: false,
});
