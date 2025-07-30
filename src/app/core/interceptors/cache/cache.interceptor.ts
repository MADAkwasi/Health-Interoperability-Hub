import { HttpHandlerFn, HttpInterceptorFn, HttpRequest, HttpResponse } from '@angular/common/http';
import { inject } from '@angular/core';
import { environment } from '@core/environments/environments';
import { CacheService } from '@core/services/cache/cache.service';
import { endpoints } from '@shared/constants/endpoints';
import { of } from 'rxjs';
import { tap } from 'rxjs/operators';

export const cacheInterceptor: HttpInterceptorFn = (
  req: HttpRequest<unknown>,
  next: HttpHandlerFn,
) => {
  const cache = inject(CacheService);
  const baseUrl = req.url.split('?')[0];
  const environments = environment.gatewayUrl;
  const endpoint = endpoints.user;

  if (req.headers.get('X-No-Cache') || baseUrl === `${environments}/${endpoint.getInfo}`)
    return next(req);

  if (['PUT', 'POST', 'DELETE', 'PATCH'].includes(req.method)) {
    cache.invalidate(baseUrl);
    return next(req);
  }

  if (req.method !== 'GET') return next(req);

  const cached = cache.get(req.urlWithParams);
  if (cached) return of(cached.clone());

  return next(req).pipe(
    tap((event) => {
      if (event instanceof HttpResponse && event.status === 200) {
        cache.put(req.urlWithParams, event);
      }
    }),
  );
};
