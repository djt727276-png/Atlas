import { HttpInterceptorFn } from '@angular/common/http';
import { catchError, throwError } from 'rxjs';

import { normalizeApiError } from './normalize-api-error';

/** Only Atlas API traffic (relative URLs under /api) is normalized. */
function isAtlasApiRequest(url: string): boolean {
  return url === '/api' || url.startsWith('/api/');
}

/**
 * Functional interceptor that normalizes Atlas API failures into AtlasApiError.
 * Successful responses pass through untouched; non-API requests are left alone;
 * cancellation is preserved (we only map the error channel).
 */
export const apiErrorInterceptor: HttpInterceptorFn = (req, next) => {
  if (!isAtlasApiRequest(req.url)) {
    return next(req);
  }
  return next(req).pipe(
    catchError((error: unknown) => throwError(() => normalizeApiError(error))),
  );
};
