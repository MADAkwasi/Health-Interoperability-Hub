import { CacheService } from './cache.service';
import { HttpResponse } from '@angular/common/http';

describe('CacheService', () => {
  let service: CacheService;
  let mockResponse: HttpResponse<unknown>;
  let mockTypedResponse: HttpResponse<{ id: number; name: string }>;

  beforeEach(() => {
    service = new CacheService();
    mockResponse = new HttpResponse({ body: 'test data' });
    mockTypedResponse = new HttpResponse({ body: { id: 1, name: 'Test' } });

    jest.spyOn(Date, 'now').mockImplementation(() => 1000);
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  describe('get', () => {
    it('should return undefined for non-existent URL', () => {
      const result = service.get('nonexistent-url');
      expect(result).toBeUndefined();
    });

    it('should return cached response for existing URL', () => {
      service.put('test-url', mockResponse);
      const result = service.get('test-url');
      expect(result).toEqual(mockResponse.clone());
    });

    it('should return typed response when specified', () => {
      service.put('typed-url', mockTypedResponse);
      const result = service.get<{ id: number; name: string }>('typed-url');
      expect(result?.body).toEqual({ id: 1, name: 'Test' });
    });

    it('should return undefined for expired cache entry', () => {
      service.put('test-url', mockResponse);

      (Date.now as jest.Mock).mockReturnValue(1000 + 5 * 60 * 1000 + 1);

      const result = service.get('test-url');
      expect(result).toBeUndefined();
    });

    it('should return response for non-expired cache entry', () => {
      service.put('test-url', mockResponse);

      (Date.now as jest.Mock).mockReturnValue(1000 + 5 * 60 * 1000 - 1);

      const result = service.get('test-url');
      expect(result).toEqual(mockResponse.clone());
    });
  });

  describe('put', () => {
    it('should store response in cache with timestamp', () => {
      service.put('test-url', mockResponse);
      const result = service.get('test-url');
      expect(result).toEqual(mockResponse.clone());
    });

    it('should overwrite existing cache entry with new timestamp', () => {
      const firstResponse = new HttpResponse({ body: 'first' });
      const secondResponse = new HttpResponse({ body: 'second' });

      service.put('test-url', firstResponse);

      (Date.now as jest.Mock).mockReturnValue(1000 + 1000);

      service.put('test-url', secondResponse);

      (Date.now as jest.Mock).mockReturnValue(1000);
      expect(service.get('test-url')).toEqual(secondResponse.clone());
    });

    it('should store different responses for different URLs', () => {
      const response1 = new HttpResponse({ body: 'one' });
      const response2 = new HttpResponse({ body: 'two' });

      service.put('url1', response1);
      service.put('url2', response2);

      expect(service.get('url1')).toEqual(response1.clone());
      expect(service.get('url2')).toEqual(response2.clone());
    });
  });

  describe('invalidate', () => {
    it('should remove specific URL from cache', () => {
      service.put('api/data/1', mockResponse);
      service.put('api/data/2', mockResponse);

      service.invalidate('api/data/1');

      expect(service.get('api/data/1')).toBeUndefined();
      expect(service.get('api/data/2')).toEqual(mockResponse.clone());
    });

    it('should remove all matching URLs when using string pattern', () => {
      service.put('api/data/1', mockResponse);
      service.put('api/data/2', mockResponse);
      service.put('api/users/1', mockResponse);

      service.invalidate('api/data');

      expect(service.get('api/data/1')).toBeUndefined();
      expect(service.get('api/data/2')).toBeUndefined();
      expect(service.get('api/users/1')).toEqual(mockResponse.clone());
    });

    it('should remove all matching URLs when using regex pattern', () => {
      service.put('api/data/1', mockResponse);
      service.put('api/data/2', mockResponse);
      service.put('api/users/1', mockResponse);

      service.invalidate(/api\/data\/\d+/);

      expect(service.get('api/data/1')).toBeUndefined();
      expect(service.get('api/data/2')).toBeUndefined();
      expect(service.get('api/users/1')).toEqual(mockResponse.clone());
    });

    it('should not throw when invalidating non-existent URL', () => {
      expect(() => service.invalidate('nonexistent')).not.toThrow();
    });
  });

  describe('cache isolation', () => {
    it('should not share cache between service instances', () => {
      const service2 = new CacheService();
      service.put('test-url', mockResponse);

      expect(service.get('test-url')).toEqual(mockResponse.clone());
      expect(service2.get('test-url')).toBeUndefined();
    });
  });
});
