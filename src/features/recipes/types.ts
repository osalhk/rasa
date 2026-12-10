/** Fields shown on a recipe card (and stored for favourites). */
export type RecipeSummary = {
  id: number;
  name: string;
  image: string;
  cuisine: string;
  difficulty: 'Easy' | 'Medium' | 'Hard' | string;
  rating: number;
  cookTimeMinutes: number;
  /** Optional so favourites saved by older versions of the app still load. */
  prepTimeMinutes?: number;
};

export type Recipe = RecipeSummary & {
  ingredients: string[];
  instructions: string[];
  prepTimeMinutes: number;
  servings: number;
  caloriesPerServing: number;
  tags: string[];
  mealType: string[];
  reviewCount: number;
};

/** Shape of DummyJSON's paged list responses. */
export type RecipePage = {
  recipes: RecipeSummary[];
  total: number;
  skip: number;
  limit: number;
};
