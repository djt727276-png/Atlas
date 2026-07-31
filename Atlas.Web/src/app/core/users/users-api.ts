import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';

import { User } from './user';

/**
 * Thin HTTP gateway for the Atlas Users resource.
 *
 * The URL is intentionally relative (`/api/Users`) so the browser never needs
 * to know the API host or port — the Angular dev-server proxy (proxy.conf.json)
 * forwards `/api` to the real ASP.NET Core API during development, and in
 * production the frontend is served from the same origin as the API.
 */
@Injectable({ providedIn: 'root' })
export class UsersApi {
  private readonly http = inject(HttpClient);

  private readonly endpoint = '/api/Users';

  getUsers(): Observable<User[]> {
    return this.http.get<User[]>(this.endpoint);
  }
}
