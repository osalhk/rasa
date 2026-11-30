import { API_BASE_URL } from '../../../services/config';
import type { RegisterValues } from '../validation';
import type { AuthUser, LoginResponse, Session } from '../types';

/** Error with a message that is safe to show to the user. */
export class AuthError extends Error {
  constructor(
    message: string,
    readonly status?: number,
  ) {
    super(message);
    this.name = 'AuthError';
  }
}

async function request<T>(path: string, init: RequestInit = {}): Promise<T> {
  let response: Response;
  try {
    response = await fetch(`${API_BASE_URL}${path}`, {
      ...init,
      headers: { 'Content-Type': 'application/json', ...init.headers },
    });
  } catch {
    throw new AuthError('No connection. Check your internet and try again.');
  }
  const body = await response.json().catch(() => ({}));
  if (!response.ok) {
    const message =
      typeof body?.message === 'string' ? body.message : 'Something went wrong. Please try again.';
    throw new AuthError(message, response.status);
  }
  return body as T;
}

/** Session lifetime requested from DummyJSON, in minutes. */
const SESSION_MINUTES = 60;

export function login(username: string, password: string): Promise<LoginResponse> {
  return request<LoginResponse>('/auth/login', {
    method: 'POST',
    body: JSON.stringify({ username, password, expiresInMins: SESSION_MINUTES }),
  });
}

export function fetchCurrentUser(accessToken: string): Promise<AuthUser> {
  return request<AuthUser>('/auth/me', {
    headers: { Authorization: `Bearer ${accessToken}` },
  });
}

export function refreshSession(refreshToken: string): Promise<Session> {
  return request<Session>('/auth/refresh', {
    method: 'POST',
    body: JSON.stringify({ refreshToken, expiresInMins: SESSION_MINUTES }),
  });
}

/**
 * DummyJSON simulates registration: the user is returned with an id but is
 * not saved, so it cannot be used to log in afterwards.
 */
export function register(values: RegisterValues): Promise<AuthUser> {
  const { firstName, lastName, username, email, password } = values;
  return request<AuthUser>('/users/add', {
    method: 'POST',
    body: JSON.stringify({ firstName, lastName, username, email, password }),
  });
}
