import {createFeatureSelector, createSelector} from '@ngrx/store';

export const selectFavoritesState = (state: any) => state.favorites;

export const selectFavorites = createSelector(
  selectFavoritesState,
  state => state.favorites
);





















