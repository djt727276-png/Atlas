import { TestBed } from '@angular/core/testing';

import { EmptyState } from './empty-state';

describe('EmptyState', () => {
  it('renders the title and message', () => {
    TestBed.configureTestingModule({ imports: [EmptyState] });
    const fixture = TestBed.createComponent(EmptyState);
    fixture.componentRef.setInput('title', 'No users yet');
    fixture.componentRef.setInput('message', 'Seed some data to see it here.');
    fixture.detectChanges();

    const text = (fixture.nativeElement as HTMLElement).textContent ?? '';
    expect(text).toContain('No users yet');
    expect(text).toContain('Seed some data to see it here.');
  });
});
