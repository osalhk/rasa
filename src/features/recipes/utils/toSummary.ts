import type { Recipe, RecipeSummary } from '../types';

/** Keeps only the card fields of a full recipe (what favourites store). */
export function toSummary(recipe: Recipe | RecipeSummary): RecipeSummary {
  const { id, name, image, cuisine, difficulty, rating, prepTimeMinutes, cookTimeMinutes } = recipe;
  return { id, name, image, cuisine, difficulty, rating, prepTimeMinutes, cookTimeMinutes };
}
