import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MessagePageComponent } from './message.component';
import { ActivatedRoute } from '@angular/router';
import { of, throwError } from 'rxjs';
import { DestroyRef } from '@angular/core';
import { RoomService } from '@core/services/room/room.service';
import { Room } from '@shared/models/websocket';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { provideHttpClient, withInterceptorsFromDi } from '@angular/common/http';

describe('MessagePageComponent', () => {
  let component: MessagePageComponent;
  let fixture: ComponentFixture<MessagePageComponent>;
  let mockRoomService: jest.Mocked<RoomService>;

  const mockRoom: Room = {
    id: 'test-room',
    participants: [
      { userId: '1', userName: 'Doctor John', active: true },
      { userId: '2', userName: 'Patient Jane', active: false },
    ],
  };

  beforeEach(async () => {
    mockRoomService = {
      getRoomDetails: jest.fn().mockReturnValue(of(mockRoom)),
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } as any;

    await TestBed.configureTestingModule({
      imports: [MessagePageComponent],
      providers: [
        provideHttpClient(withInterceptorsFromDi()),
        provideHttpClientTesting(),
        { provide: ActivatedRoute, useValue: { params: of({ roomId: 'test-room' }) } },
        { provide: RoomService, useValue: mockRoomService },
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

  describe('recipientInfo', () => {
    it('should return correct recipient info when room has participants', () => {
      expect(component['recipientInfo']()).toEqual({
        isConnected: false,
        name: 'Patient Jane',
      });
    });

    it('should return null when room has no participants', () => {
      mockRoomService.getRoomDetails.mockReturnValueOnce(
        of({
          ...mockRoom,
          participants: [],
        }),
      );

      fixture = TestBed.createComponent(MessagePageComponent);
      component = fixture.componentInstance;
      fixture.detectChanges();

      expect(component['recipientInfo']()).toBeNull();
    });

    it('should return null when room has only one participant', () => {
      mockRoomService.getRoomDetails.mockReturnValueOnce(
        of({
          ...mockRoom,
          participants: [mockRoom.participants[0]],
        }),
      );

      fixture = TestBed.createComponent(MessagePageComponent);
      component = fixture.componentInstance;
      fixture.detectChanges();

      expect(component['recipientInfo']()).toBeNull();
    });
  });

  describe('error handling', () => {
    it('should handle error when getting room details', () => {
      const consoleSpy = jest.spyOn(console, 'error').mockImplementation();
      mockRoomService.getRoomDetails.mockReturnValueOnce(throwError(() => new Error('Test error')));

      fixture = TestBed.createComponent(MessagePageComponent);
      component = fixture.componentInstance;
      fixture.detectChanges();

      expect(consoleSpy).toHaveBeenCalledWith('Error selecting room:', expect.any(Error));
      consoleSpy.mockRestore();
    });
  });
});
