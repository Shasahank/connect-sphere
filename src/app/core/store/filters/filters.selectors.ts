import { createFeatureSelector, createSelector } from '@ngrx/store';
import { FiltersState } from './filters.reducer';

export const selectFiltersState = createFeatureSelector<FiltersState>('filters');

export const selectFilters = createSelector(selectFiltersState, (state) => {
  console.log('SELECTOR: FILTER STATE', state);
  return state;
});
