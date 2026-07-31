/** A single primary-navigation destination. */
export interface NavItem {
  readonly label: string;
  readonly path: string;
}

/**
 * The one source of truth for primary navigation. Both the desktop sidebar and
 * the mobile panel render from this list — there is no second hard-coded copy.
 */
export const PRIMARY_NAV: readonly NavItem[] = [
  { label: 'Dashboard', path: '/dashboard' },
  { label: 'Users', path: '/users' },
  { label: 'Projects', path: '/projects' },
  { label: 'Tasks', path: '/tasks' },
  { label: 'Search', path: '/search' },
  { label: 'Reports', path: '/reports' },
  { label: 'Administration', path: '/administration' },
] as const;
