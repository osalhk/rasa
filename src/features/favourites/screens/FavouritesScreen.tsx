import { FlatList, StyleSheet, View } from 'react-native';
import { StateView } from '../../../components/StateView';
import type { FavouritesScreenProps } from '../../../navigation/types';
import { useAppSelector } from '../../../store/hooks';
import { spacing } from '../../../theme/tokens';
import { useColumns } from '../../../theme/useColumns';
import { useTheme } from '../../../theme/useTheme';
import { RecipeCard } from '../../recipes/components/RecipeCard';
import { selectFavouriteList } from '../selectors';

/** Reads from the persisted favourites slice, so it works offline and after restarts. */
export function FavouritesScreen({ navigation }: FavouritesScreenProps) {
  const { colors } = useTheme();
  const columns = useColumns();
  const favourites = useAppSelector(selectFavouriteList);

  if (favourites.length === 0) {
    return (
      <View style={[styles.flex, { backgroundColor: colors.background }]}>
        <StateView
          kind="empty"
          icon="heart"
          title="No favourites yet"
          message="Tap the heart on any recipe to save it here."
          action={{
            label: 'Browse recipes',
            onPress: () => navigation.navigate('HomeTab', { screen: 'Home', pop: true }),
          }}
        />
      </View>
    );
  }

  return (
    <FlatList
      testID="favourites-list"
      key={columns}
      data={favourites}
      numColumns={columns}
      keyExtractor={(item) => String(item.id)}
      style={{ backgroundColor: colors.background }}
      contentContainerStyle={styles.content}
      columnWrapperStyle={columns > 1 ? styles.row : undefined}
      renderItem={({ item }) => (
        <View style={styles.cell}>
          <RecipeCard
            recipe={item}
            onPress={(recipeId) => navigation.navigate('Details', { recipeId })}
          />
        </View>
      )}
    />
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  content: { padding: spacing.lg, gap: spacing.lg },
  row: { gap: spacing.lg },
  cell: { flex: 1 },
});
