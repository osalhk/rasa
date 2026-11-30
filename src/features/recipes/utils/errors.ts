import type { FetchBaseQueryError } from '@reduxjs/toolkit/query';
import type { SerializedError } from '@reduxjs/toolkit';

/** Turns an RTK Query error into a short message for the user. */
export function getErrorMessage(error: FetchBaseQueryError | SerializedError | undefined): string {
  if (!error) return 'Unknown error';
  if ('status' in error) {
    if (error.status === 'FETCH_ERROR') return 'No connection. Check your internet and try again.';
    if (error.status === 404) return 'This recipe could not be found.';
    if (typeof error.status === 'number' && error.status >= 500) {
      return 'The recipe server is having trouble. Please try again soon.';
    }
    return 'Could not load recipes. Please try again.';
  }
  return error.message ?? 'Unknown error';
}
