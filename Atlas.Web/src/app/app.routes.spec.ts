import { TestBed } from '@angular/core/testing';
import { Router, TitleStrategy } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { Title } from '@angular/platform-browser';
import { provideRouter } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
import {
  HttpTestingController,
  provideHttpClientTesting,
} from '@angular/common/http/testing';

import { routes } from './app.routes';
import { AtlasTitleStrategy } from './core/title-strategy';

describe('Application routing', () => {
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideRouter(routes),
        provideHttpClient(),
        provideHttpClientTesting(),
        { provide: TitleStrategy, useClass: AtlasTitleStrategy },
      ],
    });
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    // The Dashboard issues GET /api/Users; satisfy any outstanding request so
    // verify() does not report it as unexpected.
    httpMock.match('/api/Users').forEach((req) => req.flush([]));
    httpMock.verify();
  });

  it('redirects the empty path to /dashboard', async () => {
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/');
    expect(TestBed.inject(Router).url).toBe('/dashboard');
  });

  it('renders the Dashboard (with the API connection panel) at /dashboard', async () => {
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/dashboard');
    harness.detectChanges();
    const h1 = harness.routeNativeElement?.querySelector('h1');
    expect(h1?.textContent).toContain('Dashboard');
    expect(harness.routeNativeElement?.querySelector('app-connection')).not.toBeNull();
  });

  it('renders the Users feature page at /users', async () => {
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/users');
    harness.detectChanges();
    expect(harness.routeNativeElement?.querySelector('h1')?.textContent).toContain('Users');
  });

  it('renders the not-found page for an unknown URL', async () => {
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/no-such-page');
    harness.detectChanges();
    expect(harness.routeNativeElement?.querySelector('h1')?.textContent).toContain(
      'Page not found',
    );
  });

  it('marks the active navigation link with aria-current="page"', async () => {
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/users');
    harness.detectChanges();
    const active = harness.routeNativeElement?.querySelector('a[aria-current="page"]');
    expect(active?.textContent).toContain('Users');
  });

  it('applies the "<Page> | Atlas" document title strategy', async () => {
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/users');
    expect(TestBed.inject(Title).getTitle()).toBe('Users | Atlas');
    await harness.navigateByUrl('/projects');
    expect(TestBed.inject(Title).getTitle()).toBe('Projects | Atlas');
  });
});
