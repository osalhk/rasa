import { Feather } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { Pressable, StyleSheet, View } from 'react-native';
import { AppText } from '../../../components/AppText';
import { radius, spacing } from '../../../theme/tokens';
import { useTheme } from '../../../theme/useTheme';
import { FavouriteButton } from '../../favourites/components/FavouriteButton';
import type { RecipeSummary } from '../types';

type Props = { recipe: RecipeSummary; onPress: (id: number) => void };

export function RecipeCard({ recipe, onPress }: Props) {
  const { colors } = useTheme();

  return (
    <Pressable
      testID={`recipe-card-${recipe.id}`}
      accessibilityRole="button"
      accessibilityLabel={`${recipe.name}, ${recipe.cuisine}, ${recipe.difficulty}`}
      onPress={() => onPress(recipe.id)}
      style={({ pressed }) => [
        styles.card,
        { backgroundColor: colors.surface, borderColor: colors.border },
        pressed && styles.pressed,
      ]}
    >
      <Image
        source={recipe.image}
        style={[styles.image, { backgroundColor: colors.surfaceMuted }]}
        contentFit="cover"
        transition={200}
        accessibilityIgnoresInvertColors
      />
      <View style={styles.body}>
        <View style={styles.titleRow}>
          <AppText variant="subtitle" numberOfLines={2} style={styles.title}>
            {recipe.name}
          </AppText>
          <FavouriteButton recipe={recipe} showBackground={false} />
        </View>
        <AppText muted numberOfLines={1}>
          {recipe.cuisine} · {recipe.difficulty}
        </AppText>
        <View style={styles.meta}>
          <Meta icon="star" label={recipe.rating.toFixed(1)} color={colors.accent} />
          <Meta icon="clock" label={`${totalMinutes(recipe)} min`} color={colors.textMuted} />
        </View>
      </View>
    </Pressable>
  );
}

function Meta({
  icon,
  label,
  color,
}: {
  icon: keyof typeof Feather.glyphMap;
  label: string;
  color: string;
}) {
  return (
    <View style={styles.metaItem}>
      <Feather name={icon} size={14} color={color} />
      <AppText variant="caption" muted>
        {label}
      </AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    borderRadius: radius.lg,
    borderWidth: 1,
    overflow: 'hidden',
  },
  pressed: { opacity: 0.85 },
  image: { width: '100%', aspectRatio: 16 / 9 },
  body: { padding: spacing.md, gap: spacing.xs },
  titleRow: { flexDirection: 'row', alignItems: 'flex-start', gap: spacing.sm },
  title: { flex: 1, paddingTop: spacing.sm },
  meta: { flexDirection: 'row', gap: spacing.lg, marginTop: spacing.xs },
  metaItem: { flexDirection: 'row', alignItems: 'center', gap: spacing.xs },
});

/** Prep + cook, so recipes with no cooking (drinks, salads) don't show "0 min". */
function totalMinutes(recipe: RecipeSummary): number {
  return (recipe.prepTimeMinutes ?? 0) + recipe.cookTimeMinutes;
}
