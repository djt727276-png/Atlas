import { Component, input, output } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

import { NavItem, PRIMARY_NAV } from './navigation';

/**
 * Renders the primary navigation from the shared PRIMARY_NAV config. Used for
 * both the desktop sidebar and the mobile panel. Emits `linkSelected` so a host
 * (the shell) can close the mobile panel when a destination is chosen.
 */
@Component({
  selector: 'app-primary-navigation',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './primary-navigation.html',
  styleUrl: './primary-navigation.scss',
})
export class PrimaryNavigation {
  protected readonly items: readonly NavItem[] = PRIMARY_NAV;

  /** Accessible name for this navigation landmark (distinguishes the two instances). */
  readonly navLabel = input<string>('Primary');

  readonly linkSelected = output<void>();

  protected onLinkSelected(): void {
    this.linkSelected.emit();
  }
}
