import { HttpResponse } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class CacheService {
  private readonly cache = new Map<string, HttpResponse<unknown>>();

  public get<T>(url: string): HttpResponse<T> | undefined {
    return this.cache.get(url) as HttpResponse<T> | undefined;
  }

  public put<T>(url: string, response: HttpResponse<T>): void {
    this.cache.set(url, response);
  }
}
