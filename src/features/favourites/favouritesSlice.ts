import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { RecipeSummary } from '../recipes/types';

/**
 * Favourites keep a small snapshot of each recipe (not just its id) so the
 * Favourites tab can render instantly after a restart without any network.
 */
export type FavouritesState = {
  ids: number[];
  byId: Record<number, RecipeSummary>;
};

export const initialFavouritesState: FavouritesState = { ids: [], byId: {} };

const favouritesSlice = createSlice({
  name: 'favourites',
  initialState: initialFavouritesState,
  reducers: {
    favouritesHydrated: (_state, action: PayloadAction<FavouritesState>) => action.payload,
    favouriteToggled: (state, action: PayloadAction<RecipeSummary>) => {
      const recipe = action.payload;
      if (state.byId[recipe.id]) {
        delete state.byId[recipe.id];
        state.ids = state.ids.filter((id) => id !== recipe.id);
      } else {
        state.byId[recipe.id] = recipe;
        // Newest favourite first.
        state.ids.unshift(recipe.id);
      }
    },
    favouriteRemoved: (state, action: PayloadAction<number>) => {
      delete state.byId[action.payload];
      state.ids = state.ids.filter((id) => id !== action.payload);
    },
  },
});

export const { favouritesHydrated, favouriteToggled, favouriteRemoved } = favouritesSlice.actions;
export default favouritesSlice.reducer;
