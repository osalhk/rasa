import { Feather } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { ScrollView, StyleSheet, Switch, View } from 'react-native';
import { AppText } from '../../components/AppText';
import { Button } from '../../components/Button';
import { useAppDispatch, useAppSelector } from '../../store/hooks';
import { radius, spacing, touchTarget } from '../../theme/tokens';
import { useTheme } from '../../theme/useTheme';
import { logoutRequested } from '../auth/authSlice';
import { colorSchemeToggled } from './settingsSlice';

export function ProfileScreen() {
  const dispatch = useAppDispatch();
  const { colors, dark } = useTheme();
  const user = useAppSelector((state) => state.auth.user);
  const favouriteCount = useAppSelector((state) => state.favourites.ids.length);

  return (
    <ScrollView
      style={{ backgroundColor: colors.background }}
      contentContainerStyle={styles.scroll}
    >
      <View style={styles.inner}>
        <View style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.border }]}>
          {user?.image ? (
            <Image source={user.image} style={[styles.avatar, { backgroundColor: colors.surfaceMuted }]} />
          ) : (
            <View style={[styles.avatar, { backgroundColor: colors.surfaceMuted }]} />
          )}
          <View style={styles.flex}>
            <AppText variant="title" testID="profile-name">
              {user ? `${user.firstName} ${user.lastName}` : 'Guest'}
            </AppText>
            <AppText muted>@{user?.username}</AppText>
            <AppText muted>{user?.email}</AppText>
          </View>
        </View>

        <View style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.border }]}>
          <Feather name="heart" size={20} color={colors.primary} />
          <AppText style={styles.flex}>Saved recipes</AppText>
          <AppText variant="bodyStrong">{favouriteCount}</AppText>
        </View>

        <View style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.border }]}>
          <Feather name={dark ? 'moon' : 'sun'} size={20} color={colors.text} />
          <AppText style={styles.flex}>Dark mode</AppText>
          <Switch
            testID="dark-mode-switch"
            accessibilityLabel="Dark mode"
            value={dark}
            onValueChange={() => {
              dispatch(colorSchemeToggled());
            }}
            trackColor={{ true: colors.primary, false: colors.surfaceMuted }}
            thumbColor={colors.onPrimary}
          />
        </View>

        <Button
          label="Log out"
          icon="log-out"
          variant="danger"
          onPress={() => dispatch(logoutRequested())}
          testID="logout-button"
        />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  scroll: { padding: spacing.lg },
  inner: { width: '100%', maxWidth: 560, alignSelf: 'center', gap: spacing.lg },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    padding: spacing.lg,
    minHeight: touchTarget,
    borderWidth: 1,
    borderRadius: radius.lg,
  },
  avatar: { width: 64, height: 64, borderRadius: radius.pill },
});
