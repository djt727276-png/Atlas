import { AtlasApiError } from './atlas-api-error';

/**
 * One small discriminated union for async request state. It makes impossible
 * combinations unrepresentable — you cannot be loading and errored, or empty
 * and successful, at the same time.
 */
export type RequestState<T> =
  | { readonly status: 'idle' }
  | { readonly status: 'loading' }
  | { readonly status: 'success'; readonly data: T }
  | { readonly status: 'empty' }
  | { readonly status: 'error'; readonly error: AtlasApiError };

export const requestIdle = (): RequestState<never> => ({ status: 'idle' });
export const requestLoading = (): RequestState<never> => ({ status: 'loading' });
export const requestSuccess = <T>(data: T): RequestState<T> => ({ status: 'success', data });
export const requestEmpty = (): RequestState<never> => ({ status: 'empty' });
export const requestError = (error: AtlasApiError): RequestState<never> => ({
  status: 'error',
  error,
});
