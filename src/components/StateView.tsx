import { Feather } from '@expo/vector-icons';
import { ActivityIndicator, StyleSheet, View } from 'react-native';
import { spacing } from '../theme/tokens';
import { useTheme } from '../theme/useTheme';
import { AppText } from './AppText';
import { Button } from './Button';

type Props =
  | { kind: 'loading'; message?: string }
  | { kind: 'error'; message: string; onRetry: () => void }
  | {
      kind: 'empty';
      title: string;
      message?: string;
      icon?: keyof typeof Feather.glyphMap;
      action?: { label: string; onPress: () => void };
    };

/** Full-screen loading, error (with retry) and empty states. */
export function StateView(props: Props) {
  const { colors } = useTheme();

  return (
    <View style={styles.container} testID={`state-${props.kind}`}>
      {props.kind === 'loading' ? (
        <>
          <ActivityIndicator size="large" color={colors.primary} />
          {props.message ? <AppText muted>{props.message}</AppText> : null}
        </>
      ) : props.kind === 'error' ? (
        <>
          <Feather name="wifi-off" size={40} color={colors.danger} />
          <AppText variant="subtitle">Something went wrong</AppText>
          <AppText muted style={styles.center}>
            {props.message}
          </AppText>
          <Button label="Try again" icon="refresh-cw" onPress={props.onRetry} />
        </>
      ) : (
        <>
          <Feather name={props.icon ?? 'inbox'} size={40} color={colors.textMuted} />
          <AppText variant="subtitle">{props.title}</AppText>
          {props.message ? (
            <AppText muted style={styles.center}>
              {props.message}
            </AppText>
          ) : null}
          {props.action ? <Button label={props.action.label} onPress={props.action.onPress} /> : null}
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.md,
    padding: spacing.xl,
  },
  center: { textAlign: 'center' },
});
