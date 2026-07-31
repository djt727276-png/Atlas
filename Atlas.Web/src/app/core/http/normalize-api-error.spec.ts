import { HttpErrorResponse } from '@angular/common/http';

import { AtlasApiError } from './atlas-api-error';
import { normalizeApiError } from './normalize-api-error';

describe('normalizeApiError', () => {
  it('treats status 0 as a retryable network error', () => {
    const err = normalizeApiError(
      new HttpErrorResponse({ status: 0, error: new ProgressEvent('error') }),
    );
    expect(err.isNetworkError).toBeTrue();
    expect(err.isRetryable).toBeTrue();
    expect(err.status).toBe(0);
  });

  it('maps ProblemDetails fields safely', () => {
    const body = {
      type: 'https://tools.ietf.org/html/rfc9110#section-15.5.5',
      title: 'Not Found',
      status: 404,
      detail: 'No such user.',
      instance: '/api/Users/9',
      traceId: '00-abc-01',
    };
    const err = normalizeApiError(
      new HttpErrorResponse({ status: 404, statusText: 'Not Found', error: body }),
    );
    expect(err.status).toBe(404);
    expect(err.title).toBe('Not Found');
    expect(err.detail).toBe('No such user.');
    expect(err.instance).toBe('/api/Users/9');
    expect(err.traceId).toBe('00-abc-01');
    expect(err.isRetryable).toBeFalse();
  });

  it('extracts a ValidationProblemDetails errors dictionary', () => {
    const body = {
      title: 'One or more validation errors occurred.',
      status: 400,
      errors: { email: ['Email is required.'], name: ['Too short.'] },
    };
    const err = normalizeApiError(new HttpErrorResponse({ status: 400, error: body }));
    expect(err.validationErrors).toEqual({
      email: ['Email is required.'],
      name: ['Too short.'],
    });
    expect(err.hasValidationErrors).toBeTrue();
    expect(err.isRetryable).toBeFalse();
  });

  it('uses safe fallback language for a not-found with no body', () => {
    const err = normalizeApiError(
      new HttpErrorResponse({ status: 404, statusText: 'Not Found', error: null }),
    );
    expect(err.status).toBe(404);
    expect(err.title).toBe('Not found');
    expect(err.detail.length).toBeGreaterThan(0);
  });

  it('never surfaces an HTML/developer body for a 500', () => {
    const html =
      '<!DOCTYPE html><html><body>System.Exception: boom at Atlas.Api...</body></html>';
    const err = normalizeApiError(new HttpErrorResponse({ status: 500, error: html }));
    expect(err.detail).not.toContain('System.Exception');
    expect(err.isRetryable).toBeTrue();
  });

  it('handles an empty body', () => {
    const err = normalizeApiError(
      new HttpErrorResponse({ status: 502, statusText: 'Bad Gateway', error: '' }),
    );
    expect(err.status).toBe(502);
    expect(err.isRetryable).toBeTrue();
  });

  it('returns an already-normalized AtlasApiError unchanged', () => {
    const original = new AtlasApiError({
      status: 404,
      title: 'Not found',
      detail: 'x',
      isNetworkError: false,
      isRetryable: false,
    });
    expect(normalizeApiError(original)).toBe(original);
  });
});
