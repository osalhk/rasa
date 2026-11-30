import { useAppSelector } from '../store/hooks';
import { darkTheme, lightTheme, type Theme } from './tokens';

/** Returns the active theme, driven by the persisted colour-scheme setting. */
export function useTheme(): Theme {
  const scheme = useAppSelector((state) => state.settings.colorScheme);
  return scheme === 'dark' ? darkTheme : lightTheme;
}
