import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import {
  HttpTestingController,
  provideHttpClientTesting,
} from '@angular/common/http/testing';

import { UsersApi } from './users-api';
import { User } from './user';

describe('UsersApi', () => {
  let service: UsersApi;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    service = TestBed.inject(UsersApi);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('requests the relative /api/Users endpoint with GET', () => {
    let received: User[] | undefined;
    service.getUsers().subscribe((users) => (received = users));

    const req = httpMock.expectOne('/api/Users');
    expect(req.request.method).toBe('GET');
    expect(req.request.url).toBe('/api/Users');

    const payload: User[] = [
      {
        id: '11111111-1111-1111-1111-111111111111',
        firstName: 'Ada',
        lastName: 'Lovelace',
        fullName: 'Ada Lovelace',
        email: 'ada.lovelace@atlas.local',
        department: 'Engineering',
        status: 1,
        roles: ['Admin'],
        createdAtUtc: '2026-01-01T00:00:00Z',
        updatedAtUtc: null,
      },
    ];
    req.flush(payload);

    expect(received).toEqual(payload);
  });
});
