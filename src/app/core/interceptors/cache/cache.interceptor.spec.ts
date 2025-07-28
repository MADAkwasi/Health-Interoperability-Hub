import { HttpRequest, HttpResponse, HttpHandlerFn, HttpHeaders } from '@angular/common/http';
import { cacheInterceptor } from './cache.interceptor';
import { CacheService } from '@core/services/cache/cache.service';
import { of } from 'rxjs';
import { inject } from '@angular/core';

jest.mock('@angular/core', () => ({
  ...jest.requireActual('@angular/core'),
  inject: jest.fn(),
}));

describe('cacheInterceptor', () => {
  let mockCacheService: jest.Mocked<CacheService>;
  let mockNextHandler: jest.MockedFunction<HttpHandlerFn>;
  const testUrl = 'https://api.example.com/data';
  const testUrlWithParams = 'https://api.example.com/data?page=1';
  const baseUrl = 'https://api.example.com/data';

  beforeEach(() => {
    mockCacheService = {
      get: jest.fn(),
      put: jest.fn(),
      invalidate: jest.fn(),
    } as unknown as jest.Mocked<CacheService>;

    mockNextHandler = jest.fn().mockImplementation((req) => {
      return of(new HttpResponse({ body: 'fresh data', url: req.urlWithParams }));
    });

    (inject as jest.Mock).mockImplementation(() => mockCacheService);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('should be defined', () => {
    expect(cacheInterceptor).toBeDefined();
  });

  describe('cache control headers', () => {
    it('should bypass cache when X-No-Cache header is present', () => {
      const headers = new HttpHeaders().set('X-No-Cache', 'true');
      const req = new HttpRequest('GET', testUrl, null, { headers });
      const expectedResponse = new HttpResponse({ body: 'fresh data' });
      mockNextHandler.mockReturnValue(of(expectedResponse));

      cacheInterceptor(req, mockNextHandler).subscribe((response) => {
        expect(response).toBe(expectedResponse);
      });

      expect(mockCacheService.get).not.toHaveBeenCalled();
      expect(mockNextHandler).toHaveBeenCalledWith(req);
    });

    it('should not bypass cache when X-No-Cache header is absent', () => {
      const req = new HttpRequest('GET', testUrl);
      const cachedResponse = new HttpResponse({ body: 'cached data' });
      mockCacheService.get.mockReturnValue(cachedResponse);

      cacheInterceptor(req, mockNextHandler).subscribe((response) => {
        expect(response).toEqual(cachedResponse.clone());
      });

      expect(mockNextHandler).not.toHaveBeenCalled();
    });
  });

  describe('non-GET requests', () => {
    const methods = ['POST', 'PUT', 'DELETE', 'PATCH'];

    methods.forEach((method) => {
      it(`should invalidate cache and bypass for ${method} requests`, () => {
        const req = new HttpRequest(method, testUrl);
        const expectedResponse = new HttpResponse({ status: 200 });
        mockNextHandler.mockReturnValue(of(expectedResponse));

        cacheInterceptor(req, mockNextHandler).subscribe();

        expect(mockCacheService.invalidate).toHaveBeenCalledWith(baseUrl);
        expect(mockCacheService.get).not.toHaveBeenCalled();
        expect(mockNextHandler).toHaveBeenCalledWith(req);
      });
    });
  });

  describe('GET requests', () => {
    it('should return cached response if available', () => {
      const req = new HttpRequest('GET', testUrl);
      const cachedResponse = new HttpResponse({ body: 'cached data' });
      mockCacheService.get.mockReturnValue(cachedResponse);

      cacheInterceptor(req, mockNextHandler).subscribe((response) => {
        expect(response).toEqual(cachedResponse.clone());
        expect(mockNextHandler).not.toHaveBeenCalled();
      });
    });

    it('should call next handler and cache response when no cache exists', () => {
      const req = new HttpRequest('GET', testUrl);
      const freshResponse = new HttpResponse({ body: 'fresh data' });
      mockCacheService.get.mockReturnValue(undefined);
      mockNextHandler.mockReturnValue(of(freshResponse));

      cacheInterceptor(req, mockNextHandler).subscribe((response) => {
        expect(response).toBe(freshResponse);
        expect(mockCacheService.put).toHaveBeenCalledWith(req.urlWithParams, freshResponse);
      });
    });

    it('should only cache successful responses (status 200)', () => {
      const req = new HttpRequest('GET', testUrl);
      const errorResponse = new HttpResponse({ status: 404 });
      mockCacheService.get.mockReturnValue(undefined);
      mockNextHandler.mockReturnValue(of(errorResponse));

      cacheInterceptor(req, mockNextHandler).subscribe(() => {
        expect(mockCacheService.put).not.toHaveBeenCalled();
      });
    });

    it('should not cache non-HttpResponse events', () => {
      const req = new HttpRequest('GET', testUrl);
      const nonResponseEvent = { type: 0 };
      mockNextHandler.mockReturnValue(of(nonResponseEvent));

      cacheInterceptor(req, mockNextHandler).subscribe();

      expect(mockCacheService.put).not.toHaveBeenCalled();
    });
  });

  describe('URL handling', () => {
    it('should use urlWithParams as cache key', () => {
      const req = new HttpRequest('GET', testUrl, { params: { page: '1' } });
      mockCacheService.get.mockReturnValue(undefined);

      cacheInterceptor(req, mockNextHandler).subscribe(() => {
        expect(mockCacheService.put).toHaveBeenCalledWith(
          testUrlWithParams,
          expect.any(HttpResponse),
        );
      });
    });

    it('should invalidate base URL for write operations', () => {
      const req = new HttpRequest('PUT', testUrlWithParams);
      cacheInterceptor(req, mockNextHandler).subscribe();

      expect(mockCacheService.invalidate).toHaveBeenCalledWith(baseUrl);
    });
  });

  describe('error handling', () => {
    it('should pass through errors without caching', () => {
      const req = new HttpRequest('GET', testUrl);
      const error = new HttpResponse({ status: 500 });
      mockNextHandler.mockReturnValue(of(error));

      cacheInterceptor(req, mockNextHandler).subscribe({
        error: () => {
          expect(mockCacheService.put).not.toHaveBeenCalled();
        },
      });
    });
  });
});
