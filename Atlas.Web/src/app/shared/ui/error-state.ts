import { Component, input, output } from '@angular/core';

import { AtlasApiError } from '../../core/http/atlas-api-error';

/**
 * Presents a normalized AtlasApiError. Shows a short trace identifier only when
 * the API returned one, offers Retry only when the failure is retryable, and
 * never exposes the full error payload.
 */
@Component({
  selector: 'app-error-state',
  template: `
    <div class="error" role="alert">
      <p class="error__title">{{ error().title }}</p>
      <p class="error__detail">{{ error().detail }}</p>
      @if (error().traceId; as traceId) {
        <p class="error__trace">Reference: {{ traceId }}</p>
      }
      @if (error().isRetryable) {
        <button type="button" class="error__retry" (click)="retry.emit()">
          Retry
        </button>
      }
    </div>
  `,
  styles: `
    .error {
      padding: var(--atlas-space-5);
      border: 1px solid var(--atlas-error);
      border-radius: var(--atlas-radius);
      background: var(--atlas-surface);
    }
    .error__title { margin: 0; font-weight: 700; color: var(--atlas-error); }
    .error__detail { margin: var(--atlas-space-2) 0 0; }
    .error__trace {
      margin: var(--atlas-space-2) 0 0;
      color: var(--atlas-muted);
      font-size: 0.8rem;
      font-family: ui-monospace, 'SFMono-Regular', Menlo, monospace;
    }
    .error__retry {
      margin-top: var(--atlas-space-4);
      appearance: none;
      border: 1px solid var(--atlas-primary);
      background: transparent;
      color: var(--atlas-primary);
      font: inherit;
      font-weight: 600;
      padding: var(--atlas-space-2) var(--atlas-space-4);
      border-radius: var(--atlas-radius-sm);
      cursor: pointer;
      transition: background-color 0.15s ease, color 0.15s ease;
    }
    .error__retry:hover { background: var(--atlas-primary); color: var(--atlas-bg); }
    @media (prefers-reduced-motion: reduce) {
      .error__retry { transition: none; }
    }
  `,
})
export class ErrorState {
  readonly error = input.required<AtlasApiError>();
  readonly retry = output<void>();
}
