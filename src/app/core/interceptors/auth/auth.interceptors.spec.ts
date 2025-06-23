import { TestBed } from '@angular/core/testing';
import { HttpEvent, HttpHandler, HttpHeaders, HttpRequest } from '@angular/common/http';
import { AuthInterceptor } from './auth.interceptor';
import { of } from 'rxjs';

describe('AuthInterceptor', () => {
  let interceptor: AuthInterceptor;
  const mockToken = 'test-token-123';

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [AuthInterceptor],
    });
    interceptor = TestBed.inject(AuthInterceptor);

    localStorage.clear();
    jest.spyOn(localStorage, 'getItem');
  });

  it('should be created', () => {
    expect(interceptor).toBeTruthy();
  });

  it('should add Authorization header when token exists', () => {
    localStorage.setItem('accessToken', mockToken);

    const mockRequest = new HttpRequest('GET', '/api/data');
    const mockHandler: HttpHandler = {
      handle: (req: HttpRequest<unknown>) => {
        expect(req.headers.get('Authorization')).toBe(`Bearer ${mockToken}`);
        return of({} as HttpEvent<unknown>);
      },
    };

    interceptor.intercept(mockRequest, mockHandler).subscribe();
  });

  it('should not modify request when no token exists', () => {
    localStorage.removeItem('accessToken');

    const mockRequest = new HttpRequest('GET', '/api/data');
    const mockHandler: HttpHandler = {
      handle: (req: HttpRequest<unknown>) => {
        expect(req.headers.has('Authorization')).toBe(false);
        return of({} as HttpEvent<unknown>);
      },
    };

    interceptor.intercept(mockRequest, mockHandler).subscribe();
  });

  it('should pass through the request unmodified for non-API calls', () => {
    const mockRequest = new HttpRequest('GET', 'https://external-site.com/data');
    const mockHandler: HttpHandler = {
      handle: (req: HttpRequest<unknown>) => {
        expect(req.url).toBe('https://external-site.com/data');
        expect(req.headers.has('Authorization')).toBe(false);
        return of({} as HttpEvent<unknown>);
      },
    };

    interceptor.intercept(mockRequest, mockHandler).subscribe();
  });

  it('should preserve existing headers', () => {
    localStorage.setItem('accessToken', mockToken);

    const mockRequest = new HttpRequest('GET', '/api/data', {
      headers: new HttpHeaders({ 'Custom-Header': 'value' }),
    });

    const mockHandler: HttpHandler = {
      handle: (req: HttpRequest<unknown>) => {
        expect(req.headers.get('Custom-Header')).toBe('value');
        expect(req.headers.get('Authorization')).toBe(`Bearer ${mockToken}`);
        return of({} as HttpEvent<unknown>);
      },
    };

    interceptor.intercept(mockRequest, mockHandler).subscribe();
  });
});
