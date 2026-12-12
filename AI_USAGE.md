# AI Usage

## Tools used

- Claude Code (Anthropic)

## What I used AI for

- **Project setup:** creating the Expo + TypeScript project and choosing library versions that work together with Expo SDK 58.
- **First drafts of code:** the first versions of the screens, the Redux slices, the RTK Query recipes API and the navigation setup.
- **Tests and lint:** drafting the Jest tests (validation, auth and favourites reducers, pagination) and setting up ESLint.
- **README and docs:** drafting the README sections (setup, API, architecture) and the screenshots table.

## Where I corrected or changed the AI's output

1. **Duplicate Home screen**
   - **What it produced:** the "Browse recipes" button on the empty Favourites screen used `navigation.navigate('HomeTab', { screen: 'Home' })`.
   - **What I changed:** I added `pop: true` so the call is `navigation.navigate('HomeTab', { screen: 'Home', pop: true })` (`src/features/favourites/screens/FavouritesScreen.tsx`, commit `3b6e7ac`).
   - **Why:** while testing the app with Claude I found that after pressing "Browse recipes", pressing back showed the Home screen again. In React Navigation 7, `navigate` pushes a new screen when the target is in a nested stack, so a second Home was added on top of the first one. With `pop: true` it goes back to the Home screen that is already in the stack instead of adding another.

2. **"0 min" on recipe cards**
   - **What it produced:** the recipe card showed only `cookTimeMinutes`.
   - **What I changed:** the card now shows prep time + cook time. I also made `prepTimeMinutes` optional in the saved favourite type (commit `b63c40d`).
   - **Why:** some recipes, like salads, have no cooking time, so their cards said "0 min", which is wrong. Total time is what a user actually wants to know. Making the new field optional means favourites that were saved before this change still load without errors.

## How I checked the code

- Ran the app on my phone in Expo Go and tested login, scrolling, details, adding and removing favourites, restarting the app and dark mode.
- Ran `npm test`, `npm run lint` and `npm run typecheck`, and made sure all of them pass.
- Read through the code to understand it, especially the parts I explain in the demo video: navigation, the Redux store, the RTK Query API and how infinite scroll works.
