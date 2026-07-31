import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { AppShell } from './app-shell';

describe('AppShell', () => {
  let fixture: ComponentFixture<AppShell>;
  let host: HTMLElement;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [AppShell],
      providers: [provideRouter([])],
    });
    fixture = TestBed.createComponent(AppShell);
    fixture.detectChanges();
    host = fixture.nativeElement as HTMLElement;
  });

  function toggle(): HTMLButtonElement {
    return host.querySelector('.shell__menu-toggle') as HTMLButtonElement;
  }

  it('starts with the mobile navigation closed', () => {
    expect(toggle().getAttribute('aria-expanded')).toBe('false');
    expect(host.querySelector('#primary-mobile-nav')).toBeNull();
  });

  it('opens the mobile navigation from the toggle button', () => {
    toggle().click();
    fixture.detectChanges();

    expect(toggle().getAttribute('aria-expanded')).toBe('true');
    expect(host.querySelector('#primary-mobile-nav')).not.toBeNull();
  });

  it('closes the mobile navigation when Escape is pressed', () => {
    toggle().click();
    fixture.detectChanges();

    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
    fixture.detectChanges();

    expect(toggle().getAttribute('aria-expanded')).toBe('false');
    expect(host.querySelector('#primary-mobile-nav')).toBeNull();
  });

  it('closes the mobile navigation when the backdrop is activated', () => {
    toggle().click();
    fixture.detectChanges();

    (host.querySelector('.shell__backdrop') as HTMLButtonElement).click();
    fixture.detectChanges();

    expect(host.querySelector('#primary-mobile-nav')).toBeNull();
  });
});
