import { combineReducers, configureStore } from '@reduxjs/toolkit';
import authReducer from '../features/auth/authSlice';
import favouritesReducer from '../features/favourites/favouritesSlice';
import settingsReducer from '../features/settings/settingsSlice';
import { baseApi } from '../services/baseApi';
import { persistenceListener } from './persistence';

const rootReducer = combineReducers({
  auth: authReducer,
  favourites: favouritesReducer,
  settings: settingsReducer,
  [baseApi.reducerPath]: baseApi.reducer,
});

export function setupStore() {
  return configureStore({
    reducer: rootReducer,
    middleware: (getDefault) =>
      getDefault().prepend(persistenceListener.middleware).concat(baseApi.middleware),
  });
}

export const store = setupStore();

export type RootState = ReturnType<typeof rootReducer>;
export type AppStore = ReturnType<typeof setupStore>;
export type AppDispatch = AppStore['dispatch'];
