import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

export type ColorScheme = 'light' | 'dark';

export type SettingsState = {
  colorScheme: ColorScheme;
};

const initialState: SettingsState = { colorScheme: 'light' };

const settingsSlice = createSlice({
  name: 'settings',
  initialState,
  reducers: {
    settingsHydrated: (_state, action: PayloadAction<SettingsState>) => action.payload,
    colorSchemeToggled: (state) => {
      state.colorScheme = state.colorScheme === 'dark' ? 'light' : 'dark';
    },
  },
});

export const { settingsHydrated, colorSchemeToggled } = settingsSlice.actions;
export default settingsSlice.reducer;
