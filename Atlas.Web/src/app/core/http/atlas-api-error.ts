/**
 * Normalized validation errors: field name -> messages the server actually
 * returned (matching ASP.NET Core's ValidationProblemDetails `errors` shape).
 */
export type ValidationErrors = Readonly<Record<string, readonly string[]>>;

export interface AtlasApiErrorInit {
  readonly status: number;
  readonly title: string;
  readonly detail: string;
  readonly instance?: string;
  readonly traceId?: string;
  readonly validationErrors?: ValidationErrors;
  readonly isNetworkError: boolean;
  readonly isRetryable: boolean;
}

/**
 * The single, safe-to-display error the Atlas UI consumes. It deliberately
 * carries ONLY safe fields — never stack traces, exception type names, raw
 * database errors, HTML bodies, or untrusted response objects. Being a class
 * gives a reliable `instanceof` guard for "already normalized".
 */
export class AtlasApiError {
  readonly status: number;
  readonly title: string;
  readonly detail: string;
  readonly instance?: string;
  readonly traceId?: string;
  readonly validationErrors?: ValidationErrors;
  readonly isNetworkError: boolean;
  readonly isRetryable: boolean;

  constructor(init: AtlasApiErrorInit) {
    this.status = init.status;
    this.title = init.title;
    this.detail = init.detail;
    this.instance = init.instance;
    this.traceId = init.traceId;
    this.validationErrors = init.validationErrors;
    this.isNetworkError = init.isNetworkError;
    this.isRetryable = init.isRetryable;
  }

  get hasValidationErrors(): boolean {
    return (
      this.validationErrors !== undefined &&
      Object.keys(this.validationErrors).length > 0
    );
  }
}
