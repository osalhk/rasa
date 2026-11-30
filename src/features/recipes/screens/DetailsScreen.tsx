import { Feather } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { ScrollView, StyleSheet, View } from 'react-native';
import { AppText } from '../../../components/AppText';
import { StateView } from '../../../components/StateView';
import type { DetailsScreenProps } from '../../../navigation/types';
import { radius, spacing } from '../../../theme/tokens';
import { useTheme } from '../../../theme/useTheme';
import { FavouriteButton } from '../../favourites/components/FavouriteButton';
import { useGetRecipeByIdQuery } from '../recipesApi';
import { getErrorMessage } from '../utils/errors';

/** Gets only the recipe id from the route and loads its own data. */
export function DetailsScreen({ route }: DetailsScreenProps) {
  const { recipeId } = route.params;
  const { colors } = useTheme();
  const { data: recipe, error, isLoading, isError, refetch } = useGetRecipeByIdQuery(recipeId);

  if (isLoading) return <StateView kind="loading" message="Loading recipe…" />;
  if (isError || !recipe) {
    return <StateView kind="error" message={getErrorMessage(error)} onRetry={refetch} />;
  }

  const stats: { icon: keyof typeof Feather.glyphMap; label: string; value: string }[] = [
    { icon: 'clock', label: 'Prep', value: `${recipe.prepTimeMinutes} min` },
    { icon: 'thermometer', label: 'Cook', value: `${recipe.cookTimeMinutes} min` },
    { icon: 'users', label: 'Serves', value: String(recipe.servings) },
    { icon: 'zap', label: 'Calories', value: String(recipe.caloriesPerServing) },
  ];

  return (
    <ScrollView
      testID="details-screen"
      style={{ backgroundColor: colors.background }}
      contentContainerStyle={styles.scroll}
    >
      <View style={styles.inner}>
        <Image
          source={recipe.image}
          style={[styles.hero, { backgroundColor: colors.surfaceMuted }]}
          contentFit="cover"
          transition={200}
          accessibilityIgnoresInvertColors
        />

        <View style={styles.titleRow}>
          <View style={styles.flex}>
            <AppText variant="title">{recipe.name}</AppText>
            <View style={styles.rating}>
              <Feather name="star" size={16} color={colors.accent} />
              <AppText muted>
                {recipe.rating.toFixed(1)} · {recipe.reviewCount} reviews
              </AppText>
            </View>
          </View>
          <FavouriteButton recipe={recipe} size={24} />
        </View>

        <View style={styles.chips}>
          {[recipe.cuisine, recipe.difficulty, ...recipe.mealType].map((label) => (
            <View key={label} style={[styles.chip, { backgroundColor: colors.surfaceMuted }]}>
              <AppText variant="caption">{label}</AppText>
            </View>
          ))}
        </View>

        <View style={[styles.stats, { backgroundColor: colors.surface, borderColor: colors.border }]}>
          {stats.map((stat) => (
            <View key={stat.label} style={styles.stat}>
              <Feather name={stat.icon} size={18} color={colors.primary} />
              <AppText variant="bodyStrong">{stat.value}</AppText>
              <AppText variant="caption" muted>
                {stat.label}
              </AppText>
            </View>
          ))}
        </View>

        <AppText variant="subtitle">Ingredients</AppText>
        <View style={styles.list}>
          {recipe.ingredients.map((ingredient) => (
            <View key={ingredient} style={styles.listRow}>
              <Feather name="check-circle" size={16} color={colors.success} style={styles.bullet} />
              <AppText style={styles.flex}>{ingredient}</AppText>
            </View>
          ))}
        </View>

        <AppText variant="subtitle">Method</AppText>
        <View style={styles.list}>
          {recipe.instructions.map((step, index) => (
            <View key={step} style={styles.listRow}>
              <View style={[styles.stepNumber, { backgroundColor: colors.primary }]}>
                <AppText variant="caption" color={colors.onPrimary}>
                  {index + 1}
                </AppText>
              </View>
              <AppText style={styles.flex}>{step}</AppText>
            </View>
          ))}
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  scroll: { padding: spacing.lg, paddingBottom: spacing.xxl },
  inner: { width: '100%', maxWidth: 720, alignSelf: 'center', gap: spacing.lg },
  hero: { width: '100%', aspectRatio: 4 / 3, borderRadius: radius.lg },
  titleRow: { flexDirection: 'row', alignItems: 'flex-start', gap: spacing.md },
  rating: { flexDirection: 'row', alignItems: 'center', gap: spacing.xs, marginTop: spacing.xs },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
  chip: { paddingHorizontal: spacing.md, paddingVertical: spacing.xs, borderRadius: radius.pill },
  stats: {
    flexDirection: 'row',
    borderWidth: 1,
    borderRadius: radius.lg,
    paddingVertical: spacing.md,
  },
  stat: { flex: 1, alignItems: 'center', gap: 2 },
  list: { gap: spacing.sm },
  listRow: { flexDirection: 'row', gap: spacing.md, alignItems: 'flex-start' },
  bullet: { marginTop: 3 },
  stepNumber: {
    width: 24,
    height: 24,
    borderRadius: radius.pill,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
