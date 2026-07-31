import { Component, input } from '@angular/core';

/** Accessible loading indicator with a reduced-motion-friendly CSS spinner. */
@Component({
  selector: 'app-loading-indicator',
  template: `
    <p class="loading" role="status">
      <span class="loading__spinner" aria-hidden="true"></span>
      <span class="loading__label">{{ label() }}</span>
    </p>
  `,
  styles: `
    .loading {
      display: flex;
      align-items: center;
      gap: var(--atlas-space-3);
      margin: 0;
      color: var(--atlas-muted);
    }
    .loading__spinner {
      width: 1.1rem;
      height: 1.1rem;
      border-radius: 50%;
      border: 2px solid var(--atlas-border);
      border-top-color: var(--atlas-primary);
      animation: loading-spin 0.8s linear infinite;
    }
    @keyframes loading-spin {
      to { transform: rotate(360deg); }
    }
    @media (prefers-reduced-motion: reduce) {
      .loading__spinner { animation: none; }
    }
  `,
})
export class LoadingIndicator {
  readonly label = input<string>('Loading…');
}
