import { baseApi } from '../../services/baseApi';
import type { Recipe, RecipePage } from './types';
import { getNextSkip, PAGE_SIZE } from './utils/pagination';

/** Only ask for the fields a card needs, to keep list pages small. */
const LIST_FIELDS = 'name,image,cuisine,difficulty,rating,prepTimeMinutes,cookTimeMinutes';

export const recipesApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    /** Paged recipe list. The page param is DummyJSON's `skip` offset. */
    getRecipes: build.infiniteQuery<RecipePage, void, number>({
      infiniteQueryOptions: {
        initialPageParam: 0,
        getNextPageParam: (lastPage) => getNextSkip(lastPage),
      },
      query: ({ pageParam }) => ({
        url: '/recipes',
        params: { limit: PAGE_SIZE, skip: pageParam, select: LIST_FIELDS },
      }),
    }),
    getRecipeById: build.query<Recipe, number>({
      query: (id) => `/recipes/${id}`,
    }),
  }),
});

export const { useGetRecipesInfiniteQuery, useGetRecipeByIdQuery } = recipesApi;
