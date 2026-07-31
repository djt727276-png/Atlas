import { Component, input } from '@angular/core';

/** Honest empty-state message. Accepts plain text only (never raw HTML). */
@Component({
  selector: 'app-empty-state',
  template: `
    <div class="empty" role="status">
      <p class="empty__title">{{ title() }}</p>
      @if (message()) {
        <p class="empty__message">{{ message() }}</p>
      }
    </div>
  `,
  styles: `
    .empty {
      padding: var(--atlas-space-5);
      border: 1px dashed var(--atlas-border);
      border-radius: var(--atlas-radius);
      background: var(--atlas-surface);
    }
    .empty__title { margin: 0; font-weight: 600; }
    .empty__message { margin: var(--atlas-space-2) 0 0; color: var(--atlas-muted); }
  `,
})
export class EmptyState {
  readonly title = input<string>('Nothing to show');
  readonly message = input<string>('');
}
