import { TestBed } from '@angular/core/testing';

import { LoadingIndicator } from './loading-indicator';

describe('LoadingIndicator', () => {
  it('exposes an accessible loading message', () => {
    TestBed.configureTestingModule({ imports: [LoadingIndicator] });
    const fixture = TestBed.createComponent(LoadingIndicator);
    fixture.componentRef.setInput('label', 'Loading users…');
    fixture.detectChanges();

    const status = (fixture.nativeElement as HTMLElement).querySelector('[role="status"]');
    expect(status).not.toBeNull();
    expect(status?.textContent).toContain('Loading users…');
  });
});
