import { DarkTheme, DefaultTheme, NavigationContainer, type Theme as NavTheme } from '@react-navigation/native';
import { StatusBar } from 'expo-status-bar';
import { StateView } from '../components/StateView';
import { useAppSelector } from '../store/hooks';
import { useTheme } from '../theme/useTheme';
import { AuthNavigator } from './AuthNavigator';
import { MainNavigator } from './MainNavigator';

/** Shows the auth flow or the main tabs depending on the session. */
export function RootNavigator() {
  const theme = useTheme();
  const status = useAppSelector((state) => state.auth.status);

  const base = theme.dark ? DarkTheme : DefaultTheme;
  const navigationTheme: NavTheme = {
    ...base,
    colors: {
      ...base.colors,
      primary: theme.colors.primary,
      background: theme.colors.background,
      card: theme.colors.surface,
      text: theme.colors.text,
      border: theme.colors.border,
    },
  };

  return (
    <NavigationContainer theme={navigationTheme}>
      <StatusBar style={theme.dark ? 'light' : 'dark'} />
      {status === 'restoring' ? (
        <StateView kind="loading" />
      ) : status === 'signedIn' ? (
        <MainNavigator />
      ) : (
        <AuthNavigator />
      )}
    </NavigationContainer>
  );
}
