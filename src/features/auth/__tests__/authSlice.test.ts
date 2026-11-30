import reducer, {
  initialAuthState,
  loginRequested,
  logoutRequested,
  sessionRestored,
} from '../authSlice';
import type { AuthUser } from '../types';

const emily: AuthUser = {
  id: 1,
  username: 'emilys',
  email: 'emily.johnson@x.dummyjson.com',
  firstName: 'Emily',
  lastName: 'Johnson',
  image: '',
};
const credentials = { username: 'emilys', password: 'emilyspass' };

describe('authSlice', () => {
  it('marks login as pending and clears the previous error', () => {
    const state = reducer(
      { ...initialAuthState, loginError: 'Invalid credentials' },
      loginRequested.pending('req', credentials),
    );
    expect(state.loginPending).toBe(true);
    expect(state.loginError).toBeNull();
  });

  it('signs the user in when login succeeds', () => {
    const state = reducer(initialAuthState, loginRequested.fulfilled(emily, 'req', credentials));
    expect(state.status).toBe('signedIn');
    expect(state.user?.firstName).toBe('Emily');
  });

  it('keeps the server message when login fails', () => {
    const state = reducer(
      initialAuthState,
      loginRequested.rejected(null, 'req', credentials, 'Invalid credentials'),
    );
    expect(state.loginPending).toBe(false);
    expect(state.loginError).toBe('Invalid credentials');
    expect(state.status).toBe('restoring');
  });

  it('goes to the sign-in flow when no saved session is found', () => {
    const state = reducer(initialAuthState, sessionRestored.fulfilled(null, 'req'));
    expect(state.status).toBe('signedOut');
  });

  it('clears the user on logout', () => {
    const signedIn = reducer(initialAuthState, loginRequested.fulfilled(emily, 'req', credentials));
    const state = reducer(signedIn, logoutRequested.fulfilled(undefined, 'req'));
    expect(state.user).toBeNull();
    expect(state.status).toBe('signedOut');
  });
});
