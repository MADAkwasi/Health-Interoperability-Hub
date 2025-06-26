/* eslint-disable no-unused-vars */
/* eslint-disable @typescript-eslint/no-unused-vars */
import { HttpRequest, HttpEvent } from '@angular/common/http';
import { of } from 'rxjs';
import { authInterceptor } from './auth.interceptor';

describe('authInterceptor', () => {
  let nextMock: jest.Mock;
  let httpRequest: HttpRequest<unknown>;

  beforeEach(() => {
    nextMock = jest.fn((req: HttpRequest<unknown>) => of({} as HttpEvent<unknown>));
    httpRequest = new HttpRequest('GET', '/test');

    jest.spyOn(Storage.prototype, 'getItem').mockClear();
  });

  it('should add Authorization header when token is present', (done) => {
    const token = 'fake-token';

    jest.spyOn(Storage.prototype, 'getItem').mockReturnValue(token);

    authInterceptor(httpRequest, nextMock).subscribe(() => {
      expect(localStorage.getItem).toHaveBeenCalledWith('accessToken');

      expect(nextMock).toHaveBeenCalledTimes(1);

      const passedRequest = nextMock.mock.calls[0][0];

      expect(passedRequest.headers.has('Authorization')).toBe(true);
      expect(passedRequest.headers.get('Authorization')).toBe(`Bearer ${token}`);

      done();
    });
  });

  it('should NOT add Authorization header when token is null', (done) => {
    jest.spyOn(Storage.prototype, 'getItem').mockReturnValue(null);

    authInterceptor(httpRequest, nextMock).subscribe(() => {
      expect(localStorage.getItem).toHaveBeenCalledWith('accessToken');
      expect(nextMock).toHaveBeenCalledTimes(1);

      const passedRequest = nextMock.mock.calls[0][0];

      expect(passedRequest.headers.has('Authorization')).toBe(false);

      done();
    });
  });

  it('should NOT add Authorization header when token is empty string', (done) => {
    jest.spyOn(Storage.prototype, 'getItem').mockReturnValue('');

    authInterceptor(httpRequest, nextMock).subscribe(() => {
      expect(localStorage.getItem).toHaveBeenCalledWith('accessToken');
      expect(nextMock).toHaveBeenCalledTimes(1);

      const passedRequest = nextMock.mock.calls[0][0];
      expect(passedRequest.headers.has('Authorization')).toBe(false);

      done();
    });
  });
});
