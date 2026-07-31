import { TestBed } from '@angular/core/testing';

import { ErrorState } from './error-state';
import { AtlasApiError } from '../../core/http/atlas-api-error';

describe('ErrorState', () => {
  it('shows detail + trace id and emits retry for a retryable error', () => {
    TestBed.configureTestingModule({ imports: [ErrorState] });
    const fixture = TestBed.createComponent(ErrorState);
    fixture.componentRef.setInput(
      'error',
      new AtlasApiError({
        status: 0,
        title: 'Cannot reach the Atlas API',
        detail: 'The API is unavailable.',
        traceId: '00-trace-01',
        isNetworkError: true,
        isRetryable: true,
      }),
    );
    let retried = 0;
    fixture.componentInstance.retry.subscribe(() => (retried += 1));
    fixture.detectChanges();

    const host = fixture.nativeElement as HTMLElement;
    expect(host.querySelector('[role="alert"]')).not.toBeNull();
    expect(host.textContent).toContain('The API is unavailable.');
    expect(host.textContent).toContain('00-trace-01');

    const retry = host.querySelector<HTMLButtonElement>('button.error__retry');
    expect(retry).not.toBeNull();
    retry!.click();
    expect(retried).toBe(1);
  });

  it('hides retry and trace id when not applicable', () => {
    TestBed.configureTestingModule({ imports: [ErrorState] });
    const fixture = TestBed.createComponent(ErrorState);
    fixture.componentRef.setInput(
      'error',
      new AtlasApiError({
        status: 404,
        title: 'Not found',
        detail: 'The requested Atlas resource was not found.',
        isNetworkError: false,
        isRetryable: false,
      }),
    );
    fixture.detectChanges();

    const host = fixture.nativeElement as HTMLElement;
    expect(host.querySelector('button.error__retry')).toBeNull();
    expect(host.textContent).not.toContain('Reference:');
  });
});
