import { HttpErrorResponse } from '@angular/common/http';

import { AtlasApiError, ValidationErrors } from './atlas-api-error';

/** A structural view of ASP.NET Core ProblemDetails / ValidationProblemDetails. */
interface ProblemDetailsLike {
  readonly type?: string;
  readonly title?: string;
  readonly status?: number;
  readonly detail?: string;
  readonly instance?: string;
  readonly traceId?: string;
  readonly errors?: unknown;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function isProblemDetails(value: unknown): value is ProblemDetailsLike {
  if (!isRecord(value)) {
    return false;
  }
  return (
    'title' in value ||
    'detail' in value ||
    'status' in value ||
    'type' in value ||
    'errors' in value
  );
}

function isProgressEvent(value: unknown): value is ProgressEvent {
  return typeof ProgressEvent !== 'undefined' && value instanceof ProgressEvent;
}

function extractValidationErrors(value: unknown): ValidationErrors | undefined {
  if (!isRecord(value)) {
    return undefined;
  }
  const result: Record<string, readonly string[]> = {};
  for (const [field, messages] of Object.entries(value)) {
    if (Array.isArray(messages)) {
      const strings = messages.filter((m): m is string => typeof m === 'string');
      if (strings.length > 0) {
        result[field] = strings;
      }
    }
  }
  return Object.keys(result).length > 0 ? result : undefined;
}

function traceIdOf(value: unknown): string | undefined {
  if (!isRecord(value)) {
    return undefined;
  }
  const id = value['traceId'];
  return typeof id === 'string' && id.length > 0 ? id : undefined;
}

function isRetryableStatus(status: number): boolean {
  return status === 0 || status === 408 || status === 429 || status >= 500;
}

function fallbackTitle(status: number): string {
  switch (status) {
    case 0:
      return 'Cannot reach the Atlas API';
    case 400:
      return 'Invalid request';
    case 401:
      return 'Not signed in';
    case 403:
      return 'Access denied';
    case 404:
      return 'Not found';
    case 409:
      return 'Conflict';
    default:
      return status >= 500 ? 'Atlas API error' : 'Request failed';
  }
}

function fallbackDetail(status: number): string {
  switch (status) {
    case 0:
      return 'The Atlas API could not be reached. Check that the API is running, then try again.';
    case 400:
      return 'The request was rejected by the Atlas API.';
    case 401:
      return 'You need to sign in to view this.';
    case 403:
      return 'You do not have permission to view this.';
    case 404:
      return 'The requested Atlas resource was not found.';
    case 409:
      return 'This action conflicts with the current state of the data.';
    default:
      return status >= 500
        ? 'The Atlas API encountered an unexpected problem. Please try again.'
        : 'The request to the Atlas API failed.';
  }
}

function networkError(): AtlasApiError {
  return new AtlasApiError({
    status: 0,
    title: fallbackTitle(0),
    detail: fallbackDetail(0),
    isNetworkError: true,
    isRetryable: true,
  });
}

/**
 * Turn any HttpClient failure into a safe AtlasApiError. Handles connection
 * failures, ProblemDetails, validation dictionaries, plain text, HTML/dev
 * pages, and empty bodies — always starting from `unknown` and narrowing.
 * Never surfaces raw server/dev content in the user-facing message.
 */
export function normalizeApiError(error: unknown): AtlasApiError {
  // Already normalized — never wrap twice.
  if (error instanceof AtlasApiError) {
    return error;
  }

  if (error instanceof HttpErrorResponse) {
    // Status 0 = connection/network failure (server down, DNS, CORS, offline).
    if (error.status === 0) {
      return networkError();
    }

    const status = error.status;
    const body: unknown = error.error;

    // Server errors: never display the body — in Development it is a developer
    // exception page (HTML + stack trace). Use safe generic language only.
    if (status >= 500) {
      return new AtlasApiError({
        status,
        title: fallbackTitle(status),
        detail: fallbackDetail(status),
        traceId: traceIdOf(body),
        isNetworkError: false,
        isRetryable: isRetryableStatus(status),
      });
    }

    if (isProblemDetails(body)) {
      const validationErrors =
        'errors' in body ? extractValidationErrors(body.errors) : undefined;
      const title =
        typeof body.title === 'string' && body.title.length > 0
          ? body.title
          : fallbackTitle(status);
      const detail = validationErrors
        ? typeof body.detail === 'string' && body.detail.length > 0
          ? body.detail
          : 'Some fields are invalid.'
        : typeof body.detail === 'string' && body.detail.length > 0
          ? body.detail
          : fallbackDetail(status);

      return new AtlasApiError({
        status: typeof body.status === 'number' ? body.status : status,
        title,
        detail,
        instance: typeof body.instance === 'string' ? body.instance : undefined,
        traceId: traceIdOf(body),
        validationErrors,
        isNetworkError: false,
        isRetryable: isRetryableStatus(status),
      });
    }

    // Plain text, HTML, or empty body — do not display raw content.
    return new AtlasApiError({
      status,
      title: fallbackTitle(status),
      detail: fallbackDetail(status),
      isNetworkError: false,
      isRetryable: isRetryableStatus(status),
    });
  }

  // Bare ProgressEvent (some transports) = connection failure.
  if (isProgressEvent(error)) {
    return networkError();
  }

  // Truly unknown failure.
  return new AtlasApiError({
    status: 0,
    title: 'Unexpected error',
    detail: 'Something went wrong while contacting the Atlas API. Please try again.',
    isNetworkError: false,
    isRetryable: true,
  });
}
