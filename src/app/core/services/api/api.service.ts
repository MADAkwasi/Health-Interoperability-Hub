import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '@core/environments/environments';
import { HttpOptions } from '@shared/models/api';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class ApiService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = environment.authUrl;

  public get<T>(endpoint: string, options?: object) {
    return this.http.get<T>(`${this.baseUrl}/${endpoint}`, options);
  }

  public post<TResponse, TBody = unknown>(
    endpoint: string,
    body?: TBody,
    options?: HttpOptions,
  ): Observable<TResponse> {
    return this.http.post<TResponse>(`${this.baseUrl}/${endpoint}`, body, options);
  }

  public put<TResponse, TBody = unknown>(
    endpoint: string,
    body: TBody,
    options?: HttpOptions,
  ): Observable<TResponse> {
    return this.http.put<TResponse>(`${this.baseUrl}/${endpoint}`, body, options);
  }

  protected patch<TResponse, TBody = unknown>(
    endpoint: string,
    body: TBody,
    options?: HttpOptions,
  ): Observable<TResponse> {
    return this.http.put<TResponse>(`${this.baseUrl}/${endpoint}`, body, options);
  }

  public delete<T>(endpoint: string, options?: object) {
    return this.http.delete<T>(`${this.baseUrl}/${endpoint}`, options);
  }
}
