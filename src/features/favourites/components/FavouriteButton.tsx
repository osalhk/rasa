import { Feather } from '@expo/vector-icons';
import { Pressable, StyleSheet } from 'react-native';
import type { RecipeSummary } from '../../recipes/types';
import { toSummary } from '../../recipes/utils/toSummary';
import { useAppDispatch, useAppSelector } from '../../../store/hooks';
import { radius, touchTarget } from '../../../theme/tokens';
import { useTheme } from '../../../theme/useTheme';
import { favouriteToggled } from '../favouritesSlice';
import { selectIsFavourite } from '../selectors';

type Props = { recipe: RecipeSummary; size?: number; showBackground?: boolean };

export function FavouriteButton({ recipe, size = 22, showBackground = true }: Props) {
  const dispatch = useAppDispatch();
  const { colors } = useTheme();
  const isFavourite = useAppSelector((state) => selectIsFavourite(state, recipe.id));

  return (
    <Pressable
      testID={`favourite-${recipe.id}`}
      accessibilityRole="button"
      accessibilityLabel={isFavourite ? `Remove ${recipe.name} from favourites` : `Add ${recipe.name} to favourites`}
      accessibilityState={{ selected: isFavourite }}
      hitSlop={4}
      onPress={() => dispatch(favouriteToggled(toSummary(recipe)))}
      style={({ pressed }) => [
        styles.button,
        showBackground && { backgroundColor: colors.surface },
        isFavourite && { backgroundColor: colors.primaryTint },
        pressed && styles.pressed,
      ]}
    >
      {/* Feather has no filled heart, so "saved" is shown with colour and a tinted circle. */}
      <Feather name="heart" size={size} color={isFavourite ? colors.primary : colors.textMuted} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    width: touchTarget,
    height: touchTarget,
    borderRadius: radius.pill,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pressed: { opacity: 0.7 },
});
