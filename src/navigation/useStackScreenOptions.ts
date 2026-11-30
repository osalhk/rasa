import type { NativeStackNavigationOptions } from '@react-navigation/native-stack';
import { typography } from '../theme/tokens';
import { useTheme } from '../theme/useTheme';

export function useStackScreenOptions(): NativeStackNavigationOptions {
  const { colors } = useTheme();
  return {
    headerStyle: { backgroundColor: colors.surface },
    headerTintColor: colors.text,
    headerTitleStyle: { fontSize: typography.subtitle.fontSize, fontWeight: '600' },
    contentStyle: { backgroundColor: colors.background },
  };
}
