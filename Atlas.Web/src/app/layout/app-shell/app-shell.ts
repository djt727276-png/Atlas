import { Component, ElementRef, effect, inject, signal, viewChild } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router, RouterOutlet } from '@angular/router';
import { filter } from 'rxjs';

import { PrimaryNavigation } from '../primary-navigation/primary-navigation';

/**
 * Persistent Atlas application shell: skip link, responsive header, desktop
 * sidebar, accessible mobile navigation, and the main content region that hosts
 * the child router outlet. Mobile navigation state is a signal.
 */
@Component({
  selector: 'app-shell',
  imports: [RouterOutlet, PrimaryNavigation],
  templateUrl: './app-shell.html',
  styleUrl: './app-shell.scss',
  host: {
    '(document:keydown.escape)': 'onEscape()',
  },
})
export class AppShell {
  private readonly router = inject(Router);

  protected readonly mobileNavOpen = signal(false);

  private readonly menuToggle = viewChild<ElementRef<HTMLButtonElement>>('menuToggle');
  private readonly mobilePanel = viewChild<ElementRef<HTMLElement>>('mobilePanel');
  private readonly mainContent = viewChild<ElementRef<HTMLElement>>('mainContent');

  constructor() {
    // On every completed navigation: close the mobile panel and move focus to
    // the main region, so keyboard and screen-reader users land on new content.
    this.router.events
      .pipe(
        filter((event): event is NavigationEnd => event instanceof NavigationEnd),
        takeUntilDestroyed(),
      )
      .subscribe(() => {
        this.mobileNavOpen.set(false);
        this.mainContent()?.nativeElement.focus();
      });

    // When the mobile panel opens, move focus into it.
    effect(() => {
      if (this.mobileNavOpen()) {
        this.mobilePanel()?.nativeElement.focus();
      }
    });
  }

  protected toggleMobileNav(): void {
    this.mobileNavOpen.update((open) => !open);
  }

  /** Close the mobile panel and, by default, return focus to the toggle. */
  protected closeMobileNav(returnFocus = true): void {
    if (!this.mobileNavOpen()) {
      return;
    }
    this.mobileNavOpen.set(false);
    if (returnFocus) {
      this.menuToggle()?.nativeElement.focus();
    }
  }

  protected onEscape(): void {
    this.closeMobileNav();
  }

  protected onNavLinkSelected(): void {
    // Navigation fires NavigationEnd, which closes the panel and moves focus to
    // the main region — so focus is not pulled back to the toggle here.
    this.mobileNavOpen.set(false);
  }
}
