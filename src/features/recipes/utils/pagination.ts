import type { RecipePage, RecipeSummary } from '../types';

/** Number of recipes requested per page. */
export const PAGE_SIZE = 10;

/**
 * Works out the `skip` value for the next page from the last response.
 * Returns undefined when every item has been loaded, which tells RTK Query
 * there is no next page.
 */
export function getNextSkip(lastPage: Pick<RecipePage, 'skip' | 'limit' | 'total'>): number | undefined {
  const next = lastPage.skip + lastPage.limit;
  return lastPage.limit > 0 && next < lastPage.total ? next : undefined;
}

/**
 * Flattens loaded pages into one list, keeping the first copy of each id.
 * Guards against duplicates if the server's data shifts between page requests.
 */
export function mergeUniqueById(pages: readonly Pick<RecipePage, 'recipes'>[]): RecipeSummary[] {
  const seen = new Set<number>();
  const merged: RecipeSummary[] = [];
  for (const page of pages) {
    for (const recipe of page.recipes) {
      if (!seen.has(recipe.id)) {
        seen.add(recipe.id);
        merged.push(recipe);
      }
    }
  }
  return merged;
}
