import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { AuthError, fetchCurrentUser, login, refreshSession } from './services/authService';
import { clearSession, loadSession, saveSession } from './services/secureTokenStorage';
import type { AuthUser } from './types';
import type { LoginValues } from './validation';

export type AuthStatus = 'restoring' | 'signedOut' | 'signedIn';

export type AuthState = {
  status: AuthStatus;
  user: AuthUser | null;
  loginPending: boolean;
  loginError: string | null;
};

export const initialAuthState: AuthState = {
  status: 'restoring',
  user: null,
  loginPending: false,
  loginError: null,
};

function toUser(data: AuthUser): AuthUser {
  const { id, username, email, firstName, lastName, image } = data;
  return { id, username, email, firstName, lastName, image };
}

export const loginRequested = createAsyncThunk<AuthUser, LoginValues, { rejectValue: string }>(
  'auth/login',
  async ({ username, password }, { rejectWithValue }) => {
    try {
      const result = await login(username.trim(), password);
      await saveSession({ accessToken: result.accessToken, refreshToken: result.refreshToken });
      return toUser(result);
    } catch (error) {
      return rejectWithValue(error instanceof AuthError ? error.message : 'Login failed');
    }
  },
);

/** On launch, read the token from secure storage and load the user it belongs to. */
export const sessionRestored = createAsyncThunk<AuthUser | null>('auth/restore', async () => {
  const session = await loadSession();
  if (!session) return null;
  try {
    return toUser(await fetchCurrentUser(session.accessToken));
  } catch (error) {
    if (error instanceof AuthError && error.status === 401) {
      // Access token expired: try the refresh token once.
      try {
        const refreshed = await refreshSession(session.refreshToken);
        await saveSession(refreshed);
        return toUser(await fetchCurrentUser(refreshed.accessToken));
      } catch {
        // Fall through and sign out.
      }
    }
    await clearSession();
    return null;
  }
});

export const logoutRequested = createAsyncThunk('auth/logout', async () => {
  await clearSession();
});

const authSlice = createSlice({
  name: 'auth',
  initialState: initialAuthState,
  reducers: {
    loginErrorCleared: (state) => {
      state.loginError = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loginRequested.pending, (state) => {
        state.loginPending = true;
        state.loginError = null;
      })
      .addCase(loginRequested.fulfilled, (state, action) => {
        state.loginPending = false;
        state.status = 'signedIn';
        state.user = action.payload;
      })
      .addCase(loginRequested.rejected, (state, action) => {
        state.loginPending = false;
        state.loginError = action.payload ?? 'Login failed';
      })
      .addCase(sessionRestored.fulfilled, (state, action) => {
        state.user = action.payload;
        state.status = action.payload ? 'signedIn' : 'signedOut';
      })
      .addCase(sessionRestored.rejected, (state) => {
        state.user = null;
        state.status = 'signedOut';
      })
      .addCase(logoutRequested.fulfilled, () => ({ ...initialAuthState, status: 'signedOut' }));
  },
});

export const { loginErrorCleared } = authSlice.actions;
export default authSlice.reducer;
