import type { ReactNode } from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Feather } from '@expo/vector-icons';
import { AppText } from '../../../components/AppText';
import { radius, spacing } from '../../../theme/tokens';
import { useTheme } from '../../../theme/useTheme';

type Props = { title: string; subtitle: string; children: ReactNode };

/** Shared frame for the login and register screens. */
export function AuthLayout({ title, subtitle, children }: Props) {
  const { colors } = useTheme();
  return (
    <SafeAreaView style={[styles.flex, { backgroundColor: colors.background }]}>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">
          <View style={styles.inner}>
            <View style={[styles.logo, { backgroundColor: colors.primary }]}>
              <Feather name="coffee" size={28} color={colors.onPrimary} />
            </View>
            <AppText variant="display">{title}</AppText>
            <AppText muted>{subtitle}</AppText>
            <View style={styles.form}>{children}</View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  scroll: { flexGrow: 1, justifyContent: 'center', padding: spacing.xl },
  // Keep forms readable on tablets.
  inner: { width: '100%', maxWidth: 480, alignSelf: 'center', gap: spacing.sm },
  logo: {
    width: 56,
    height: 56,
    borderRadius: radius.lg,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.md,
  },
  form: { gap: spacing.lg, marginTop: spacing.xl },
});
