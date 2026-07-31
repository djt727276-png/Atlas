import { HttpClient, provideHttpClient, withInterceptors } from '@angular/common/http';
import {
  HttpTestingController,
  provideHttpClientTesting,
} from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';

import { apiErrorInterceptor } from './api-error.interceptor';
import { AtlasApiError } from './atlas-api-error';

describe('apiErrorInterceptor', () => {
  let http: HttpClient;
  let mock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(withInterceptors([apiErrorInterceptor])),
        provideHttpClientTesting(),
      ],
    });
    http = TestBed.inject(HttpClient);
    mock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    mock.verify();
  });

  it('passes successful API responses through unchanged', () => {
    let result: unknown;
    http.get('/api/Users').subscribe((r) => (result = r));
    mock.expectOne('/api/Users').flush([{ id: '1' }]);
    expect(result).toEqual([{ id: '1' }]);
  });

  it('normalizes an API failure into AtlasApiError', () => {
    let caught: unknown;
    http.get('/api/Users').subscribe({ next: () => undefined, error: (e) => (caught = e) });
    mock
      .expectOne('/api/Users')
      .flush(
        { title: 'Not Found', status: 404, traceId: '00-abc' },
        { status: 404, statusText: 'Not Found' },
      );
    expect(caught instanceof AtlasApiError).toBeTrue();
    const err = caught as AtlasApiError;
    expect(err.status).toBe(404);
    expect(err.traceId).toBe('00-abc');
    expect(err.isRetryable).toBeFalse();
  });

  it('does not reclassify non-API requests', () => {
    let caught: unknown;
    http
      .get('/assets/config.json')
      .subscribe({ next: () => undefined, error: (e) => (caught = e) });
    mock
      .expectOne('/assets/config.json')
      .flush('boom', { status: 500, statusText: 'Server Error' });
    expect(caught instanceof AtlasApiError).toBeFalse();
  });
});
