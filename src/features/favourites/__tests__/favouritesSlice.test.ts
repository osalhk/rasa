import type { RecipeSummary } from '../../recipes/types';
import reducer, {
  favouriteRemoved,
  favouritesHydrated,
  favouriteToggled,
  initialFavouritesState,
} from '../favouritesSlice';

const pizza: RecipeSummary = {
  id: 1,
  name: 'Classic Margherita Pizza',
  image: 'https://cdn.dummyjson.com/recipe-images/1.webp',
  cuisine: 'Italian',
  difficulty: 'Easy',
  rating: 4.6,
  cookTimeMinutes: 15,
};
const stirFry: RecipeSummary = { ...pizza, id: 2, name: 'Vegetarian Stir-Fry', cuisine: 'Asian' };

describe('favouritesSlice', () => {
  it('adds a recipe that is not yet a favourite', () => {
    const state = reducer(initialFavouritesState, favouriteToggled(pizza));
    expect(state.ids).toEqual([1]);
    expect(state.byId[1]).toEqual(pizza);
  });

  it('removes a recipe when toggled a second time', () => {
    const added = reducer(initialFavouritesState, favouriteToggled(pizza));
    const removed = reducer(added, favouriteToggled(pizza));
    expect(removed).toEqual(initialFavouritesState);
  });

  it('puts the newest favourite first', () => {
    let state = reducer(initialFavouritesState, favouriteToggled(pizza));
    state = reducer(state, favouriteToggled(stirFry));
    expect(state.ids).toEqual([2, 1]);
  });

  it('removes by id without touching other favourites', () => {
    let state = reducer(initialFavouritesState, favouriteToggled(pizza));
    state = reducer(state, favouriteToggled(stirFry));
    state = reducer(state, favouriteRemoved(1));
    expect(state.ids).toEqual([2]);
    expect(state.byId[1]).toBeUndefined();
  });

  it('replaces state with what was loaded from storage', () => {
    const saved = { ids: [2], byId: { 2: stirFry } };
    expect(reducer(initialFavouritesState, favouritesHydrated(saved))).toEqual(saved);
  });
});
