import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MessagePageComponent } from './message.component';
import { ActivatedRoute } from '@angular/router';
import { of } from 'rxjs';
import { DestroyRef } from '@angular/core';
import { WebSocketService } from '@core/services/websocket/websocket.service';
import { MessageService } from '@core/services/message/message.service';
import { FileUploadService } from '@core/services/file-upload/file-upload.service';
import { HttpClient } from '@angular/common/http';

describe('MessagePageComponent', () => {
  let component: MessagePageComponent;
  let fixture: ComponentFixture<MessagePageComponent>;

  const mockActivatedRoute = {
    params: of({ id: 'test-room' }),
  };

  const mockWebSocketService = {
    connect: jest.fn(),
    disconnect: jest.fn(),
    messages$: of({}),
    connectionStatus$: of(true),
    typingUsers$: of(new Map<string, boolean>()),
  };

  const mockMessageService = {
    getMessages: jest.fn().mockReturnValue(of([])),
  };

  const mockFileUploadService = {
    uploadFile: jest.fn().mockReturnValue(of({})),
  };

  const mockHttpClient = {
    post: jest.fn(),
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MessagePageComponent],
      providers: [
        { provide: ActivatedRoute, useValue: mockActivatedRoute },
        { provide: WebSocketService, useValue: mockWebSocketService },
        { provide: MessageService, useValue: mockMessageService },
        { provide: FileUploadService, useValue: mockFileUploadService },
        { provide: HttpClient, useValue: mockHttpClient },
        { provide: DestroyRef, useValue: {} },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(MessagePageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should disconnect from websocket on destroy', () => {
    fixture.destroy();
    expect(mockWebSocketService.disconnect).toHaveBeenCalled();
  });
});
