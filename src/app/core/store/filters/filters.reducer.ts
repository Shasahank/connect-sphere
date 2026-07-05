import { createReducer, on } from '@ngrx/store';
import * as FiltersActions from './filters.actions';

export interface FiltersState {
  searchQuery: string;
  showMyPostsOnly: boolean;
}

export const initialState: FiltersState = {
  searchQuery: '',
  showMyPostsOnly: false,
};

export const filtersReducer = createReducer(
  initialState,

  on(FiltersActions.setFilters, (state, { searchQuery, showMyPostsOnly }) => {
    console.log('REDUCER: FILTER UPDATED', { searchQuery, showMyPostsOnly });

    return {
      ...state,
      searchQuery,
      showMyPostsOnly,
    };
  }),
);
