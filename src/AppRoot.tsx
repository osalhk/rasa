import { useEffect } from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { Provider } from 'react-redux';
import { sessionRestored } from './features/auth/authSlice';
import { RootNavigator } from './navigation/RootNavigator';
import { hydratePersistedState } from './store/persistence';
import { store } from './store/store';

export function AppRoot() {
  useEffect(() => {
    // Load saved favourites/settings first, then check the stored token.
    hydratePersistedState(store.dispatch).finally(() => store.dispatch(sessionRestored()));
  }, []);

  return (
    <Provider store={store}>
      <SafeAreaProvider>
        <RootNavigator />
      </SafeAreaProvider>
    </Provider>
  );
}
