import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { PrimaryNavigation } from './primary-navigation';

describe('PrimaryNavigation', () => {
  it('renders every primary destination as a link, in order', () => {
    TestBed.configureTestingModule({
      imports: [PrimaryNavigation],
      providers: [provideRouter([])],
    });
    const fixture = TestBed.createComponent(PrimaryNavigation);
    fixture.detectChanges();

    const labels = Array.from(
      (fixture.nativeElement as HTMLElement).querySelectorAll('a.primary-nav__link'),
    ).map((a) => a.textContent?.trim());

    expect(labels).toEqual([
      'Dashboard',
      'Users',
      'Projects',
      'Tasks',
      'Search',
      'Reports',
      'Administration',
    ]);
  });

  it('emits linkSelected when a destination is chosen', () => {
    TestBed.configureTestingModule({
      imports: [PrimaryNavigation],
      providers: [provideRouter([])],
    });
    const fixture = TestBed.createComponent(PrimaryNavigation);
    let emitted = 0;
    fixture.componentInstance.linkSelected.subscribe(() => (emitted += 1));
    fixture.detectChanges();

    (fixture.nativeElement as HTMLElement)
      .querySelector<HTMLAnchorElement>('a.primary-nav__link')!
      .click();

    expect(emitted).toBe(1);
  });
});
