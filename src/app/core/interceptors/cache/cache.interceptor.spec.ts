import { HttpRequest, HttpResponse, HttpHandlerFn } from '@angular/common/http';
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

  beforeEach(() => {
    mockCacheService = {
      get: jest.fn(),
      put: jest.fn(),
    } as unknown as jest.Mocked<CacheService>;

    mockNextHandler = jest.fn();

    (inject as jest.Mock).mockImplementation(() => mockCacheService);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('should be defined', () => {
    expect(cacheInterceptor).toBeDefined();
  });

  describe('non-GET requests', () => {
    it('should bypass cache for POST requests', () => {
      const req = new HttpRequest('POST', testUrl);
      const expectedResponse = new HttpResponse({ status: 200 });
      mockNextHandler.mockReturnValue(of(expectedResponse));

      const result$ = cacheInterceptor(req, mockNextHandler);

      result$.subscribe((response) => {
        expect(response).toBe(expectedResponse);
        expect(mockCacheService.get).not.toHaveBeenCalled();
        expect(mockCacheService.put).not.toHaveBeenCalled();
      });

      expect(mockNextHandler).toHaveBeenCalledWith(req);
    });

    it('should bypass cache for PUT requests', () => {
      const req = new HttpRequest('PUT', testUrl);
      const expectedResponse = new HttpResponse({ status: 200 });
      mockNextHandler.mockReturnValue(of(expectedResponse));

      cacheInterceptor(req, mockNextHandler).subscribe();

      expect(mockCacheService.get).not.toHaveBeenCalled();
      expect(mockNextHandler).toHaveBeenCalledWith(req);
    });

    it('should bypass cache for DELETE requests', () => {
      const req = new HttpRequest('DELETE', testUrl);
      const expectedResponse = new HttpResponse({ status: 200 });
      mockNextHandler.mockReturnValue(of(expectedResponse));

      cacheInterceptor(req, mockNextHandler).subscribe();

      expect(mockCacheService.get).not.toHaveBeenCalled();
      expect(mockNextHandler).toHaveBeenCalledWith(req);
    });
  });

  describe('GET requests', () => {
    it('should return cached response if available', () => {
      const req = new HttpRequest('GET', testUrl);
      const cachedResponse = new HttpResponse({ body: 'cached data' });
      mockCacheService.get.mockReturnValue(cachedResponse);

      const result$ = cacheInterceptor(req, mockNextHandler);

      result$.subscribe((response) => {
        expect(response).toEqual(cachedResponse.clone());
        expect(mockNextHandler).not.toHaveBeenCalled();
        expect(mockCacheService.put).not.toHaveBeenCalled();
      });
    });

    it('should call next handler and cache response when no cache exists', () => {
      const req = new HttpRequest('GET', testUrl);
      const freshResponse = new HttpResponse({ body: 'fresh data' });
      mockCacheService.get.mockReturnValue(undefined);
      mockNextHandler.mockReturnValue(of(freshResponse));

      const result$ = cacheInterceptor(req, mockNextHandler);

      result$.subscribe((response) => {
        expect(response).toBe(freshResponse);
        expect(mockCacheService.put).toHaveBeenCalledWith(req.urlWithParams, freshResponse);
      });

      expect(mockNextHandler).toHaveBeenCalledWith(req);
    });

    it('should not cache non-HttpResponse events', () => {
      const req = new HttpRequest('GET', testUrl);
      const nonResponseEvent = { type: 0 };
      mockCacheService.get.mockReturnValue(undefined);
      mockNextHandler.mockReturnValue(of(nonResponseEvent));

      cacheInterceptor(req, mockNextHandler).subscribe();

      expect(mockCacheService.put).not.toHaveBeenCalled();
    });

    it('should handle errors without trying to cache', () => {
      const req = new HttpRequest('GET', testUrl);
      const errorResponse = new HttpResponse({ status: 500 });
      mockCacheService.get.mockReturnValue(undefined);
      mockNextHandler.mockReturnValue(of(errorResponse));

      cacheInterceptor(req, mockNextHandler).subscribe({
        error: () => {
          expect(mockCacheService.put).not.toHaveBeenCalled();
        },
      });
    });
  });

  describe('URL handling', () => {
    it('should use urlWithParams as cache key', () => {
      const req = new HttpRequest('GET', testUrl, { params: { page: '1' } });
      const freshResponse = new HttpResponse({ body: 'data' });
      mockCacheService.get.mockReturnValue(undefined);
      mockNextHandler.mockReturnValue(of(freshResponse));

      cacheInterceptor(req, mockNextHandler).subscribe(() => {
        expect(mockCacheService.put).toHaveBeenCalledWith(req.urlWithParams, freshResponse);
      });
    });
  });
});
