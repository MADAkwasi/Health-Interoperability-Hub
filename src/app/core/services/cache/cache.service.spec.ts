import { CacheService } from './cache.service';
import { HttpResponse } from '@angular/common/http';

describe('CacheService', () => {
  let service: CacheService;

  beforeEach(() => {
    service = new CacheService();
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
      const mockResponse = new HttpResponse({ body: 'test data' });
      service.put('test-url', mockResponse);

      const result = service.get('test-url');
      expect(result).toBe(mockResponse);
    });

    it('should return typed response when specified', () => {
      const mockResponse = new HttpResponse({ body: { id: 1, name: 'Test' } });
      service.put('typed-url', mockResponse);

      const result = service.get<{ id: number; name: string }>('typed-url');
      expect(result?.body).toEqual({ id: 1, name: 'Test' });
    });
  });

  describe('put', () => {
    it('should store response in cache', () => {
      const mockResponse = new HttpResponse({ body: 'test data' });
      service.put('test-url', mockResponse);

      expect(service.get('test-url')).toBe(mockResponse);
    });

    it('should overwrite existing cache entry', () => {
      const firstResponse = new HttpResponse({ body: 'first' });
      const secondResponse = new HttpResponse({ body: 'second' });

      service.put('test-url', firstResponse);
      service.put('test-url', secondResponse);

      expect(service.get('test-url')).toBe(secondResponse);
    });

    it('should store different responses for different URLs', () => {
      const response1 = new HttpResponse({ body: 'one' });
      const response2 = new HttpResponse({ body: 'two' });

      service.put('url1', response1);
      service.put('url2', response2);

      expect(service.get('url1')).toBe(response1);
      expect(service.get('url2')).toBe(response2);
    });
  });

  describe('cache isolation', () => {
    it('should not share cache between service instances', () => {
      const service2 = new CacheService();
      const mockResponse = new HttpResponse({ body: 'test' });

      service.put('test-url', mockResponse);

      expect(service.get('test-url')).toBe(mockResponse);
      expect(service2.get('test-url')).toBeUndefined();
    });
  });
});
