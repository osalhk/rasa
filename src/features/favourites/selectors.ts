import { createSelector } from '@reduxjs/toolkit';
import type { RootState } from '../../store/store';

const selectFavouritesState = (state: RootState) => state.favourites;

export const selectFavouriteList = createSelector(selectFavouritesState, (favourites) =>
  favourites.ids.map((id) => favourites.byId[id]),
);

export const selectIsFavourite = (state: RootState, id: number) => Boolean(state.favourites.byId[id]);
