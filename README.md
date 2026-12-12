# Rasa: Recipe Discovery App

IN3210 Mobile Applications Development, Assignment 2.

Rasa lets you sign in, browse recipes in an endlessly scrolling list, open a recipe's full details and save favourites that are kept after the app restarts.

| | |
| --- | --- |
| **Index** | 234070B |
| **Domain** (last digit 0) | Food & Recipes |
| **Twist** (second-last digit 7) | Infinite scroll |
| **Bonus** | Dark mode toggle, remembered after restart |

## Screenshots

| Login | Home | Details |
| --- | --- | --- |
| ![Login](docs/screenshots/login.png) | ![Home](docs/screenshots/home.png) | ![Details](docs/screenshots/details.png) |

| Favourites | Infinite scroll (end of list) | Dark mode |
| --- | --- | --- |
| ![Favourites](docs/screenshots/favourites.png) | ![Infinite scroll](docs/screenshots/infinite-scroll.png) | ![Dark mode](docs/screenshots/dark-mode.png) |

## Setup

Requirements: Node 20 or newer, and the **Expo Go** app on an Android or iOS phone (or an emulator).

```bash
git clone https://github.com/osalhk/rasa.git
cd rasa
npm install
npx expo start
```

Scan the QR code with Expo Go (Android) or the Camera app (iOS).

**Demo login** (DummyJSON test user): `emilys` / `emilyspass`

| Command | What it does |
| --- | --- |
| `npm start` | Start the Expo dev server |
| `npm test` | Run the Jest tests |
| `npm run lint` | Run ESLint |
| `npm run typecheck` | Run the TypeScript compiler without emitting |

## API

| Purpose | Endpoint |
| --- | --- |
| Login | `POST https://dummyjson.com/auth/login` |
| Current user / restore session | `GET https://dummyjson.com/auth/me` |
| Refresh session | `POST https://dummyjson.com/auth/refresh` |
| Register (simulated) | `POST https://dummyjson.com/users/add` |
| Recipe list (paged) | `GET https://dummyjson.com/recipes?limit=10&skip=N` |
| Recipe details | `GET https://dummyjson.com/recipes/:id` |

**Why DummyJSON Recipes instead of TheMealDB:** my twist is infinite scroll, which needs an API that returns results one page at a time. TheMealDB has no paging: a category request returns every meal at once, so "pages" would have to be faked by slicing the array on the phone. DummyJSON's `/recipes` endpoint supports `limit` and `skip`, so each page is a real network request, and the response includes `total`, which tells the app when it has reached the end. It is also the same service used for authentication, so there is one base URL.

## Architecture

```
src/
├── AppRoot.tsx            Redux provider, startup (load saved state, restore session)
├── navigation/            Navigators and typed param lists
│   ├── types.ts           Every ParamList and screen-props type
│   ├── RootNavigator.tsx  Chooses the auth flow or main tabs from auth.status
│   ├── AuthNavigator.tsx  Login → Register stack
│   └── MainNavigator.tsx  Bottom tabs: Home stack, Favourites stack, Profile
├── store/                 configureStore, typed hooks, persistence middleware
├── services/              Shared RTK Query base API, AsyncStorage helpers, config
├── theme/                 Design tokens (colours, spacing, type), useTheme, useColumns
├── components/            Reusable UI: AppText, Button, TextField, StateView, Banner
└── features/
    ├── auth/              Slice + thunks, zod schemas, API service, secure token storage, screens
    ├── recipes/           RTK Query endpoints, pagination utils, RecipeCard, Home and Details screens
    ├── favourites/        Slice, selectors, FavouriteButton, Favourites screen
    └── settings/          Dark mode slice and Profile screen
```

API calls, state and UI are kept apart: screens never call `fetch` directly. They use RTK Query hooks (recipes) or dispatch thunks (auth). Storage is wrapped in small modules (`secureTokenStorage.ts`, `persistentStorage.ts`) so that it can be swapped or mocked.

### Libraries and where they are used

| Area | Library | Where |
| --- | --- | --- |
| Navigation | React Navigation 7 (native stack + bottom tabs) | `src/navigation/` |
| State | Redux Toolkit, React Redux | `src/store/`, `features/*/…Slice.ts` |
| Server data | RTK Query (`infiniteQuery`, `query`) | `features/recipes/recipesApi.ts` |
| Forms | react-hook-form + zod (`@hookform/resolvers`) | `features/auth/validation.ts`, auth screens |
| Secure token storage | expo-secure-store (iOS Keychain / Android Keystore) | `features/auth/services/secureTokenStorage.ts` |
| Favourites and settings | AsyncStorage via a listener middleware | `store/persistence.ts` |
| Images | expo-image | `RecipeCard`, `DetailsScreen`, `ProfileScreen` |
| Icons | Feather from `@expo/vector-icons` | Everywhere icons are shown |
| Tests | Jest (`jest-expo` preset) | `features/*/__tests__/` |
| Lint | ESLint 9 with `eslint-config-expo` | `eslint.config.js` |

## State management choice

The app uses **Redux Toolkit**, with **RTK Query for the recipe data** and **`createAsyncThunk` for authentication**.

- **Recipes → RTK Query.** The recipe list and details are server data: they need caching, loading and error flags, retries and refetching. RTK Query gives all of these from one endpoint definition. Its `infiniteQuery` endpoint type handles the page bookkeeping for the twist (`fetchNextPage`, `hasNextPage`, `isFetchingNextPage`). Opening the same recipe twice is served from the cache.
- **Auth → thunks.** Logging in is not just a request. It also writes tokens to the Keychain/Keystore, and restoring a session reads them, calls `/auth/me` and may refresh an expired token. Those side effects fit naturally in a thunk, and the `auth` slice holds the session status that drives the navigator.
- **Favourites and dark mode → plain slices**, saved by a `createListenerMiddleware` listener. The reducers stay pure (so they are easy to test), and the saving happens in one place.

## Twist: Infinite scroll

1. `recipesApi.getRecipes` is an RTK Query **infinite query**. The page parameter is DummyJSON's `skip` offset, starting at `0`, with `PAGE_SIZE = 10`.
2. `getNextSkip` (in `utils/pagination.ts`) computes the next offset from the last response, and returns `undefined` once `skip + limit >= total`. That sets `hasNextPage` to `false`, so no further requests are made.
3. The Home `FlatList` calls `loadMore` from `onEndReached` (threshold 0.5). `onEndReached` can fire more than once, so `loadMore` only fetches when `hasNextPage && !isFetchingNextPage && !isFetchNextPageError`.
4. **No duplicate items:** the loaded pages are flattened with `mergeUniqueById`, which keeps only the first copy of each recipe id. The `FlatList` keys are the recipe ids.
5. **"Loading more" indicator:** the list footer shows a spinner and "Loading more recipes…" while `isFetchingNextPage` is true. If a page fails, it shows a Retry button instead, and after the last page it shows "You've seen all N recipes".
6. **Pull-to-refresh:** a `RefreshControl` calls `refetch({ refetchCachedPages: false })`, which drops the extra pages and reloads from the first page.

## Key decisions

> ✏️ **Rewrite this section in your own words before submitting.** The assignment marks your explanation, not the code's.

1. **RTK Query for recipes, thunks for auth.** See "State management choice" above.
2. **Feature-based folders.** Each feature (`auth`, `recipes`, `favourites`, `settings`) owns its slice, API code, components, screens and tests, so everything about a feature is in one folder. Only code shared by several features goes in `components/`, `theme/` or `services/`.
3. **Favourites store a snapshot, not just an id.** Each favourite keeps the card fields (name, image, cuisine, rating…). The Favourites tab therefore renders straight away after a restart without any network request. Details still loads the full recipe by id.
4. **Tokens in expo-secure-store.** It is backed by the iOS Keychain and the Android Keystore, so it meets the "no AsyncStorage or MMKV for tokens" rule while still working in Expo Go. Both the access and refresh tokens are kept there, and logout deletes them.
5. **Typed navigation with Details in two stacks.** Details is registered in both the Home stack and the Favourites stack, so the back button returns to the tab you came from. Both stacks declare `Details: { recipeId: number }`, so only the id is ever passed.
6. **Simulated registration.** DummyJSON's `/users/add` returns the new user but does not save it, so a new account cannot log in. After registering, the app returns to Login and explains this, instead of pretending the account works.

## Testing

```bash
npm test
```

24 Jest tests in 4 suites:

- `auth/__tests__/validation.test.ts`: login and register rules (empty fields, email format, password strength, password confirmation, username characters).
- `auth/__tests__/authSlice.test.ts`: login pending, success and failure, restoring a session, logout.
- `favourites/__tests__/favouritesSlice.test.ts`: add, remove, toggle, newest-first order, loading from storage.
- `recipes/__tests__/pagination.test.ts`: next-page offset, end of list, de-duplicating pages.
