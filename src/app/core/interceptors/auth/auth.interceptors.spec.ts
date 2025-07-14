import { HttpRequest, HttpEvent } from '@angular/common/http';
import { of } from 'rxjs';
import { authInterceptor } from './auth.interceptor';

describe('authInterceptor', () => {
  let nextMock: jest.Mock;
  let httpRequest: HttpRequest<unknown>;

  beforeEach(() => {
    // eslint-disable-next-line @typescript-eslint/no-unused-vars, no-unused-vars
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

  describe('AWS URL handling', () => {
    it('should skip Authorization header for AWS URLs when token exists', (done) => {
      const token = 'fake-token';
      const awsUrl = 'https://s3.amazonaws.com/bucket/file';

      jest.spyOn(Storage.prototype, 'getItem').mockReturnValue(token);
      const awsRequest = new HttpRequest('GET', awsUrl);

      authInterceptor(awsRequest, nextMock).subscribe(() => {
        expect(localStorage.getItem).toHaveBeenCalledWith('accessToken');
        expect(nextMock).toHaveBeenCalledTimes(1);

        const passedRequest = nextMock.mock.calls[0][0];
        expect(passedRequest.headers.has('Authorization')).toBe(false);
        expect(passedRequest.url).toBe(awsUrl);

        done();
      });
    });

    it('should skip Authorization header for AWS URLs when token is null', (done) => {
      jest.spyOn(Storage.prototype, 'getItem').mockReturnValue(null);
      const awsRequest = new HttpRequest('GET', 'https://dynamodb.amazonaws.com/table');

      authInterceptor(awsRequest, nextMock).subscribe(() => {
        expect(localStorage.getItem).toHaveBeenCalledWith('accessToken');
        expect(nextMock).toHaveBeenCalledTimes(1);

        const passedRequest = nextMock.mock.calls[0][0];
        expect(passedRequest.headers.has('Authorization')).toBe(false);
        expect(passedRequest.url).toContain('amazonaws.com');

        done();
      });
    });

    it('should handle AWS URLs with different subdomains', (done) => {
      const token = 'fake-token';
      jest.spyOn(Storage.prototype, 'getItem').mockReturnValue(token);

      const awsUrls = [
        'https://s3.amazonaws.com/bucket/file',
        'https://ec2.amazonaws.com/api',
        'https://custom.bucket.s3.amazonaws.com/file',
      ];

      awsUrls.forEach((url, index) => {
        const awsRequest = new HttpRequest('GET', url);
        authInterceptor(awsRequest, nextMock).subscribe(() => {
          const passedRequest = nextMock.mock.calls[index][0];
          expect(passedRequest.headers.has('Authorization')).toBe(false);

          if (index === awsUrls.length - 1) {
            done();
          }
        });
      });
    });
  });
});
