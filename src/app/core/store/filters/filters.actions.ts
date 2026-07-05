import { createAction, props } from '@ngrx/store';

export const setFilters = createAction(
  '[Filters] Set Filters',
  props<{
    searchQuery: string;
    showMyPostsOnly: boolean;
  }>(),
);
