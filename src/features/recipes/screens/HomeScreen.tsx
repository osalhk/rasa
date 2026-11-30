import { useCallback, useMemo, useState } from 'react';
import { ActivityIndicator, FlatList, RefreshControl, StyleSheet, View } from 'react-native';
import { AppText } from '../../../components/AppText';
import { Button } from '../../../components/Button';
import { StateView } from '../../../components/StateView';
import type { HomeScreenProps } from '../../../navigation/types';
import { spacing } from '../../../theme/tokens';
import { useColumns } from '../../../theme/useColumns';
import { useTheme } from '../../../theme/useTheme';
import { RecipeCard } from '../components/RecipeCard';
import { useGetRecipesInfiniteQuery } from '../recipesApi';
import type { RecipeSummary } from '../types';
import { getErrorMessage } from '../utils/errors';
import { mergeUniqueById } from '../utils/pagination';

export function HomeScreen({ navigation }: HomeScreenProps) {
  const { colors } = useTheme();
  const columns = useColumns();
  const [refreshing, setRefreshing] = useState(false);

  const {
    data,
    error,
    isLoading,
    isError,
    hasNextPage,
    isFetchingNextPage,
    isFetchNextPageError,
    fetchNextPage,
    refetch,
  } = useGetRecipesInfiniteQuery();

  // Pages are merged by id so a recipe can never appear twice.
  const recipes = useMemo(() => mergeUniqueById(data?.pages ?? []), [data]);

  const openDetails = useCallback(
    (recipeId: number) => navigation.navigate('Details', { recipeId }),
    [navigation],
  );

  const loadMore = useCallback(() => {
    // onEndReached can fire several times in a row, so only ask once per page.
    if (hasNextPage && !isFetchingNextPage && !isFetchNextPageError) {
      fetchNextPage();
    }
  }, [hasNextPage, isFetchingNextPage, isFetchNextPageError, fetchNextPage]);

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    try {
      // Drop the extra pages and start again from page one.
      await refetch({ refetchCachedPages: false });
    } finally {
      setRefreshing(false);
    }
  }, [refetch]);

  const renderItem = useCallback(
    ({ item }: { item: RecipeSummary }) => (
      <View style={styles.cell}>
        <RecipeCard recipe={item} onPress={openDetails} />
      </View>
    ),
    [openDetails],
  );

  if (isLoading) return <StateView kind="loading" message="Loading recipes…" />;

  if (isError && recipes.length === 0) {
    return <StateView kind="error" message={getErrorMessage(error)} onRetry={() => refetch()} />;
  }

  return (
    <FlatList
      testID="recipe-list"
      key={columns}
      data={recipes}
      numColumns={columns}
      keyExtractor={(item) => String(item.id)}
      renderItem={renderItem}
      style={{ backgroundColor: colors.background }}
      contentContainerStyle={recipes.length === 0 ? styles.emptyContainer : styles.content}
      columnWrapperStyle={columns > 1 ? styles.row : undefined}
      onEndReached={loadMore}
      onEndReachedThreshold={0.5}
      refreshControl={
        <RefreshControl
          refreshing={refreshing}
          onRefresh={onRefresh}
          tintColor={colors.primary}
          colors={[colors.primary]}
        />
      }
      ListEmptyComponent={
        <StateView
          kind="empty"
          icon="book-open"
          title="No recipes yet"
          message="Pull down to refresh and check again."
        />
      }
      ListFooterComponent={
        <ListFooter
          loadingMore={isFetchingNextPage}
          failed={isFetchNextPageError}
          finished={!hasNextPage && recipes.length > 0}
          count={recipes.length}
          onRetry={() => fetchNextPage()}
        />
      }
    />
  );
}

type FooterProps = {
  loadingMore: boolean;
  failed: boolean;
  finished: boolean;
  count: number;
  onRetry: () => void;
};

function ListFooter({ loadingMore, failed, finished, count, onRetry }: FooterProps) {
  const { colors } = useTheme();

  if (loadingMore) {
    return (
      <View style={styles.footer} testID="loading-more">
        <ActivityIndicator color={colors.primary} />
        <AppText muted>Loading more recipes…</AppText>
      </View>
    );
  }
  if (failed) {
    return (
      <View style={styles.footer}>
        <AppText muted>{"Couldn't load more recipes."}</AppText>
        <Button label="Retry" icon="refresh-cw" variant="secondary" onPress={onRetry} />
      </View>
    );
  }
  if (finished) {
    return (
      <View style={styles.footer}>
        <AppText muted variant="caption">
          {`You've seen all ${count} recipes`}
        </AppText>
      </View>
    );
  }
  return null;
}

const styles = StyleSheet.create({
  content: { padding: spacing.lg, gap: spacing.lg },
  emptyContainer: { flexGrow: 1 },
  row: { gap: spacing.lg },
  cell: { flex: 1 },
  footer: { alignItems: 'center', gap: spacing.sm, paddingVertical: spacing.xl },
});
