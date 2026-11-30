import { createListenerMiddleware, isAnyOf } from '@reduxjs/toolkit';
import {
  favouriteRemoved,
  favouritesHydrated,
  favouriteToggled,
  type FavouritesState,
} from '../features/favourites/favouritesSlice';
import {
  colorSchemeToggled,
  settingsHydrated,
  type SettingsState,
} from '../features/settings/settingsSlice';
import { loadJson, saveJson, storageKeys } from '../services/persistentStorage';
import type { AppDispatch, RootState } from './store';

/**
 * Writes favourites and settings to AsyncStorage whenever they change.
 * Keeping this in middleware means reducers stay pure and testable.
 */
export const persistenceListener = createListenerMiddleware();

const startAppListening = persistenceListener.startListening.withTypes<RootState, AppDispatch>();

startAppListening({
  matcher: isAnyOf(favouriteToggled, favouriteRemoved),
  effect: async (_action, api) => {
    await saveJson(storageKeys.favourites, api.getState().favourites);
  },
});

startAppListening({
  actionCreator: colorSchemeToggled,
  effect: async (_action, api) => {
    await saveJson(storageKeys.settings, api.getState().settings);
  },
});

/** Loads saved favourites and settings into the store at startup. */
export async function hydratePersistedState(dispatch: AppDispatch): Promise<void> {
  const [favourites, settings] = await Promise.all([
    loadJson<FavouritesState>(storageKeys.favourites),
    loadJson<SettingsState>(storageKeys.settings),
  ]);
  if (favourites) dispatch(favouritesHydrated(favourites));
  if (settings) dispatch(settingsHydrated(settings));
}
