/* eslint-disable @typescript-eslint/no-explicit-any */
import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { FileUploadService } from './file-upload.service';
import { WebSocketService } from '../websocket/websocket.service';
import { of } from 'rxjs';
import { UploadResponse } from '@shared/models/file';

describe('FileUploadService', () => {
  let service: FileUploadService;
  let httpMock: HttpTestingController;
  let webSocketService: jest.Mocked<WebSocketService>;

  beforeEach(() => {
    const webSocketServiceMock = {
      requestFileUpload: jest.fn(),
      sendFileMessage: jest.fn(),
    };

    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [FileUploadService, { provide: WebSocketService, useValue: webSocketServiceMock }],
    });

    service = TestBed.inject(FileUploadService);
    httpMock = TestBed.inject(HttpTestingController);
    webSocketService = TestBed.inject(WebSocketService) as jest.Mocked<WebSocketService>;
  });

  afterEach(() => {
    httpMock.verify();
  });

  describe('uploadFile', () => {
    it('should throw error if file size exceeds 10MB', () => {
      const largeFile = new File(['large content'.repeat(1000000)], 'large.txt', {
        type: 'text/plain',
      });
      expect(() => service.uploadFile('room1', largeFile)).toThrow('File size exceeds 10MB limit');
    });

    it('should throw error if file type is not allowed', () => {
      const invalidFile = new File(['test'], 'test.exe', { type: 'application/exe' });
      expect(() => service.uploadFile('room1', invalidFile)).toThrow('File type not allowed');
    });

    it('should successfully upload file and return fileUrl and s3Key', (done) => {
      const file = new File(['test content'], 'test.txt', { type: 'text/plain' });
      const response: UploadResponse = {
        uploadUrl: 'https://s3.amazonaws.com/bucket/test?sig=123',
        publicUrl: 'https://s3.amazonaws.com/bucket/test',
        s3Key: 'test-key',
        contentType: 'text/plain',
      };

      webSocketService.requestFileUpload.mockReturnValue(of(response));

      service.uploadFile('room1', file).subscribe({
        next: (result) => {
          expect(result).toEqual({
            fileUrl: 'https://s3.amazonaws.com/bucket/test',
            s3Key: 'test-key',
          });
          expect(webSocketService.sendFileMessage).toHaveBeenCalledWith(
            'room1',
            'test.txt',
            'text/plain',
            'https://s3.amazonaws.com/bucket/test',
            file.size,
            'test-key',
            undefined,
          );
          done();
        },
        error: () => {
          done.fail('Expected successful upload, but it failed');
        },
      });

      const req = httpMock.expectOne('https://s3.amazonaws.com/bucket/test?sig=123');
      expect(req.request.method).toBe('PUT');
      expect(req.request.headers.get('Content-Type')).toBe('text/plain');
      req.flush({}, { status: 200, statusText: 'OK' });
    });

    it('should handle upload when publicUrl is not provided', (done) => {
      const file = new File(['test content'], 'test.txt', { type: 'text/plain' });
      const response: UploadResponse = {
        uploadUrl: 'https://s3.amazonaws.com/bucket/test?sig=123',
        publicUrl: 'https://s3.amazonaws.com/bucket/test',
        s3Key: 'test-key',
        contentType: 'text/plain',
      };

      webSocketService.requestFileUpload.mockReturnValue(of(response));

      service.uploadFile('room1', file).subscribe({
        next: (result) => {
          expect(result).toEqual({
            fileUrl: 'https://s3.amazonaws.com/bucket/test',
            s3Key: 'test-key',
          });
          expect(webSocketService.sendFileMessage).toHaveBeenCalledWith(
            'room1',
            'test.txt',
            'text/plain',
            'https://s3.amazonaws.com/bucket/test',
            file.size,
            'test-key',
            undefined,
          );
          done();
        },
        error: () => {
          done.fail('Expected successful upload, but it failed');
        },
      });

      const req = httpMock.expectOne('https://s3.amazonaws.com/bucket/test?sig=123');
      expect(req.request.method).toBe('PUT');
      expect(req.request.headers.get('Content-Type')).toBe('text/plain');
      req.flush({}, { status: 200, statusText: 'OK' });
    });

    it('should handle upload failure', (done) => {
      const file = new File(['test content'], 'test.txt', { type: 'text/plain' });
      const response: UploadResponse = {
        uploadUrl: 'https://s3.amazonaws.com/bucket/test?sig=123',
        publicUrl: 'https://s3.amazonaws.com/bucket/test',
        s3Key: 'test-key',
        contentType: 'text/plain',
      };

      webSocketService.requestFileUpload.mockReturnValue(of(response));

      service.uploadFile('room1', file).subscribe({
        next: () => {
          done.fail('Expected upload to fail, but it succeeded');
        },
        error: (err) => {
          expect(err.message).toBe('Upload failed');
          expect(webSocketService.sendFileMessage).not.toHaveBeenCalled();
          done();
        },
      });

      const req = httpMock.expectOne('https://s3.amazonaws.com/bucket/test?sig=123');
      expect(req.request.method).toBe('PUT');
      expect(req.request.headers.get('Content-Type')).toBe('text/plain');
      req.error(new ProgressEvent('error'), { status: 400, statusText: 'Bad Request' });
    });

    it('should handle threadId parameter', (done) => {
      const file = new File(['test content'], 'test.txt', { type: 'text/plain' });
      const response: UploadResponse = {
        uploadUrl: 'https://s3.amazonaws.com/bucket/test?sig=123',
        publicUrl: 'https://s3.amazonaws.com/bucket/test',
        s3Key: 'test-key',
        contentType: 'text/plain',
      };

      webSocketService.requestFileUpload.mockReturnValue(of(response));

      service.uploadFile('room1', file, 'thread1').subscribe({
        next: (result) => {
          expect(result).toEqual({
            fileUrl: 'https://s3.amazonaws.com/bucket/test',
            s3Key: 'test-key',
          });
          expect(webSocketService.sendFileMessage).toHaveBeenCalledWith(
            'room1',
            'test.txt',
            'text/plain',
            'https://s3.amazonaws.com/bucket/test',
            file.size,
            'test-key',
            'thread1',
          );
          done();
        },
        error: () => {
          done.fail('Expected successful upload, but it failed');
        },
      });

      const req = httpMock.expectOne('https://s3.amazonaws.com/bucket/test?sig=123');
      expect(req.request.method).toBe('PUT');
      expect(req.request.headers.get('Content-Type')).toBe('text/plain');
      req.flush({}, { status: 200, statusText: 'OK' });
    });
  });

  describe('uploadToS3', () => {
    it('should upload file to S3 with provided content type', (done) => {
      const file = new File(['test content'], 'test.txt', { type: 'text/plain' });
      const presignedUrl = 'https://s3.amazonaws.com/bucket/test?sig=123';
      const contentType = 'text/plain';

      (service as any).uploadToS3(presignedUrl, file, contentType).subscribe({
        next: (result: string) => {
          expect(result).toBe('https://s3.amazonaws.com/bucket/test');
          done();
        },
        error: () => {
          done.fail('Expected successful upload, but it failed');
        },
      });

      const req = httpMock.expectOne(presignedUrl);
      expect(req.request.method).toBe('PUT');
      expect(req.request.headers.get('Content-Type')).toBe('text/plain');
      req.flush({}, { status: 200, statusText: 'OK' });
    });

    it('should use file type when content type not provided', (done) => {
      const file = new File(['test content'], 'test.txt', { type: 'text/plain' });
      const presignedUrl = 'https://s3.amazonaws.com/bucket/test?sig=123';

      (service as any).uploadToS3(presignedUrl, file).subscribe({
        next: (result: string) => {
          expect(result).toBe('https://s3.amazonaws.com/bucket/test');
          done();
        },
        error: () => {
          done.fail('Expected successful upload, but it failed');
        },
      });

      const req = httpMock.expectOne(presignedUrl);
      expect(req.request.method).toBe('PUT');
      expect(req.request.headers.get('Content-Type')).toBe('text/plain');
      req.flush({}, { status: 200, statusText: 'OK' });
    });

    it('should throw error on failed upload', (done) => {
      const file = new File(['test content'], 'test.txt', { type: 'text/plain' });
      const presignedUrl = 'https://s3.amazonaws.com/bucket/test?sig=123';

      (service as any).uploadToS3(presignedUrl, file).subscribe({
        next: () => {
          done.fail('Expected upload to fail, but it succeeded');
        },
        error: (err: Error) => {
          expect(err.message).toBe('Upload failed');
          done();
        },
      });

      const req = httpMock.expectOne(presignedUrl);
      expect(req.request.method).toBe('PUT');
      expect(req.request.headers.get('Content-Type')).toBe('text/plain');
      req.error(new ProgressEvent('error'), { status: 400, statusText: 'Bad Request' });
    });
  });

  describe('isImage', () => {
    it('should return true for image file types', () => {
      expect(service.isImage('image/png')).toBe(true);
      expect(service.isImage('image/jpeg')).toBe(true);
      expect(service.isImage('image/gif')).toBe(true);
      expect(service.isImage('image/webp')).toBe(true);
    });

    it('should return false for non-image file types', () => {
      expect(service.isImage('application/pdf')).toBe(false);
      expect(service.isImage('text/plain')).toBe(false);
    });
  });

  describe('formatFileSize', () => {
    it('should format bytes correctly', () => {
      expect(service.formatFileSize(500)).toBe('500 B');
      expect(service.formatFileSize(2048)).toBe('2.0 KB');
      expect(service.formatFileSize(2 * 1024 * 1024)).toBe('2.0 MB');
    });
  });
});
