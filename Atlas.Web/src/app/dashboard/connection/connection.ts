import { Component, DestroyRef, OnInit, computed, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

import { UsersApi } from '../../core/users/users-api';
import { User } from '../../core/users/user';
import { AtlasApiError } from '../../core/http/atlas-api-error';
import { normalizeApiError } from '../../core/http/normalize-api-error';
import {
  RequestState,
  requestEmpty,
  requestError,
  requestIdle,
  requestLoading,
  requestSuccess,
} from '../../core/http/request-state';
import { LoadingIndicator } from '../../shared/ui/loading-indicator';
import { EmptyState } from '../../shared/ui/empty-state';
import { ErrorState } from '../../shared/ui/error-state';

/**
 * Live proof the Angular client is connected to the real Atlas API and SQL
 * Server data. Uses the discriminated RequestState signal and the shared state
 * components; errors arrive already normalized (via the interceptor) and are
 * re-normalized defensively before display.
 */
@Component({
  selector: 'app-connection',
  imports: [LoadingIndicator, EmptyState, ErrorState],
  templateUrl: './connection.html',
  styleUrl: './connection.scss',
})
export class Connection implements OnInit {
  private readonly usersApi = inject(UsersApi);
  private readonly destroyRef = inject(DestroyRef);

  protected readonly state = signal<RequestState<readonly User[]>>(requestIdle());

  protected readonly status = computed(() => this.state().status);
  protected readonly users = computed<readonly User[]>(() => {
    const current = this.state();
    return current.status === 'success' ? current.data : [];
  });
  protected readonly userCount = computed(() => this.users().length);
  protected readonly userLabel = computed(() => (this.userCount() === 1 ? 'user' : 'users'));
  protected readonly error = computed<AtlasApiError | null>(() => {
    const current = this.state();
    return current.status === 'error' ? current.error : null;
  });

  ngOnInit(): void {
    this.load();
  }

  protected retry(): void {
    this.load();
  }

  private load(): void {
    this.state.set(requestLoading());
    this.usersApi
      .getUsers()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (users) =>
          this.state.set(users.length > 0 ? requestSuccess(users) : requestEmpty()),
        error: (error: unknown) => this.state.set(requestError(normalizeApiError(error))),
      });
  }
}
