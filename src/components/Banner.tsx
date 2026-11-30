import { Feather } from '@expo/vector-icons';
import { StyleSheet, View } from 'react-native';
import { radius, spacing } from '../theme/tokens';
import { useTheme } from '../theme/useTheme';
import { AppText } from './AppText';

type Props = { message: string; tone?: 'error' | 'info' };

export function Banner({ message, tone = 'error' }: Props) {
  const { colors } = useTheme();
  const isError = tone === 'error';
  return (
    <View
      accessibilityRole="alert"
      style={[
        styles.banner,
        { backgroundColor: isError ? colors.dangerSurface : colors.surfaceMuted },
      ]}
    >
      <Feather
        name={isError ? 'alert-circle' : 'info'}
        size={18}
        color={isError ? colors.danger : colors.text}
      />
      <AppText style={styles.text} color={isError ? colors.danger : colors.text}>
        {message}
      </AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  banner: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.sm,
    padding: spacing.md,
    borderRadius: radius.md,
  },
  text: { flex: 1 },
});
