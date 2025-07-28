import { HttpResponse } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class CacheService {
  private readonly cache = new Map<
    string,
    {
      response: HttpResponse<unknown>;
      timestamp: number;
    }
  >();

  private readonly CACHE_TTL = 5 * 60 * 1000;

  public get<T>(url: string): HttpResponse<T> | undefined {
    const entry = this.cache.get(url);
    if (!entry) return undefined;

    if (Date.now() - entry.timestamp > this.CACHE_TTL) {
      this.cache.delete(url);
      return undefined;
    }

    return entry.response.clone() as HttpResponse<T>;
  }

  public put<T>(url: string, response: HttpResponse<T>): void {
    this.cache.set(url, {
      response: response.clone(),
      timestamp: Date.now(),
    });
  }

  public invalidate(urlPattern: string | RegExp): void {
    Array.from(this.cache.keys()).forEach((key) => {
      if (typeof urlPattern === 'string' ? key.includes(urlPattern) : urlPattern.test(key)) {
        this.cache.delete(key);
      }
    });
  }
}
