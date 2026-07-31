import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import {
  HttpTestingController,
  provideHttpClientTesting,
} from '@angular/common/http/testing';

import { Connection } from './connection';
import { User } from '../../core/users/user';
import { apiErrorInterceptor } from '../../core/http/api-error.interceptor';

const SAMPLE_USERS: User[] = [
  {
    id: '1',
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
  {
    id: '2',
    firstName: 'Alan',
    lastName: 'Turing',
    fullName: 'Alan Turing',
    email: 'alan.turing@atlas.local',
    department: null,
    status: 1,
    roles: [],
    createdAtUtc: '2026-01-01T00:00:00Z',
    updatedAtUtc: null,
  },
];

describe('Connection (Dashboard)', () => {
  let fixture: ComponentFixture<Connection>;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [Connection],
      providers: [
        provideHttpClient(withInterceptors([apiErrorInterceptor])),
        provideHttpClientTesting(),
      ],
    });
    fixture = TestBed.createComponent(Connection);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  function text(): string {
    return (fixture.nativeElement as HTMLElement).textContent ?? '';
  }

  it('shows the loading state while the request is in flight', () => {
    fixture.detectChanges(); // ngOnInit -> request pending
    expect(text()).toContain('Connecting to the Atlas API');
    httpMock.expectOne('/api/Users').flush(SAMPLE_USERS);
  });

  it('renders real seeded users on success', () => {
    fixture.detectChanges();
    httpMock.expectOne('/api/Users').flush(SAMPLE_USERS);
    fixture.detectChanges();

    expect(text()).toContain('Connected to Atlas');
    expect(text()).toContain('2 users');
    expect(text()).toContain('Ada Lovelace');
    expect(text()).toContain('alan.turing@atlas.local');
  });

  it('shows an honest empty state when no users are seeded', () => {
    fixture.detectChanges();
    httpMock.expectOne('/api/Users').flush([]);
    fixture.detectChanges();

    expect(text()).toContain('No users yet');
  });

  it('shows a normalized failure and retries on demand', () => {
    fixture.detectChanges();
    httpMock.expectOne('/api/Users').error(new ProgressEvent('offline'));
    fixture.detectChanges();

    expect(text()).toContain('Cannot reach the Atlas API');

    const retry = (fixture.nativeElement as HTMLElement).querySelector<HTMLButtonElement>(
      'button.error__retry',
    );
    expect(retry).not.toBeNull();

    retry!.click();
    fixture.detectChanges();

    httpMock.expectOne('/api/Users').flush(SAMPLE_USERS);
    fixture.detectChanges();

    expect(text()).toContain('Ada Lovelace');
    expect(text()).not.toContain('Cannot reach the Atlas API');
  });
});
