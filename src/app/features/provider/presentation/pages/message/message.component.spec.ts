/* eslint-disable @typescript-eslint/no-explicit-any */
import { ComponentFixture, TestBed, fakeAsync, tick } from '@angular/core/testing';
import { MessagePageComponent } from './message.component';
import { RoomService } from '@core/services/room/room.service';
import { Router } from '@angular/router';
import { Room } from '@shared/models/websocket';
import { of, throwError } from 'rxjs';
import { InputComponent, ButtonComponent } from '@shared/components';
import { LucideAngularModule } from 'lucide-angular';
import { CommonModule } from '@angular/common';
import { RouterTestingModule } from '@angular/router/testing';

describe('MessagePageComponent', () => {
  let component: MessagePageComponent;
  let fixture: ComponentFixture<MessagePageComponent>;
  let mockRoomService: jest.Mocked<RoomService>;
  let mockRouter: jest.Mocked<Router>;

  const mockRoom: Room = {
    id: 'room1',
    participants: [
      { userId: 'user1', userName: 'Current User', active: true },
      { userId: 'user2', userName: 'Recipient User', active: true },
    ],
    messages: [],
  };

  beforeEach(async () => {
    mockRoomService = {
      getUserRooms: jest.fn().mockReturnValue(of([mockRoom])),
      getRoomDetails: jest.fn().mockReturnValue(of(mockRoom)),
    } as any;

    mockRouter = {
      navigate: jest.fn().mockResolvedValue(true),
    } as any;

    await TestBed.configureTestingModule({
      imports: [
        MessagePageComponent,
        InputComponent,
        ButtonComponent,
        LucideAngularModule,
        CommonModule,
        RouterTestingModule,
      ],
      providers: [
        { provide: RoomService, useValue: mockRoomService },
        { provide: Router, useValue: mockRouter },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(MessagePageComponent);
    component = fixture.componentInstance;
  });

  afterEach(() => {
    fixture.destroy();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should initialize searchKeyword with empty FormControl', () => {
    expect(component['searchKeyword']().value).toBe('');
  });

  describe('ngOnInit', () => {
    it('should fetch user rooms and update userRooms signal', fakeAsync(() => {
      component.ngOnInit();
      tick();
      expect(mockRoomService.getUserRooms).toHaveBeenCalled();
      expect(component['userRooms']()).toEqual([mockRoom]);
    }));

    it('should handle error when fetching user rooms', fakeAsync(() => {
      const consoleSpy = jest.spyOn(console, 'error').mockImplementation();
      const error = new Error('Failed to fetch rooms');
      mockRoomService.getUserRooms.mockReturnValue(throwError(() => error));

      component.ngOnInit();
      tick();

      expect(mockRoomService.getUserRooms).toHaveBeenCalled();
      expect(component['userRooms']()).toEqual([]);
      expect(consoleSpy).toHaveBeenCalledWith('Error fetching rooms:', error);
      consoleSpy.mockRestore();
    }));
  });

  describe('fetchRooms', () => {
    it('should fetch user rooms and update userRooms signal', fakeAsync(() => {
      component['fetchRooms']();
      tick();
      expect(mockRoomService.getUserRooms).toHaveBeenCalled();
      expect(component['userRooms']()).toEqual([mockRoom]);
    }));

    it('should handle error when fetching user rooms', fakeAsync(() => {
      const consoleSpy = jest.spyOn(console, 'error').mockImplementation();
      const error = new Error('Failed to fetch rooms');
      mockRoomService.getUserRooms.mockReturnValue(throwError(() => error));

      component['fetchRooms']();
      tick();

      expect(mockRoomService.getUserRooms).toHaveBeenCalled();
      expect(component['userRooms']()).toEqual([]);
      expect(consoleSpy).toHaveBeenCalledWith('Error fetching rooms:', error);
      consoleSpy.mockRestore();
    }));
  });

  describe('selectRoom', () => {
    it('should fetch room details, update selectedRoom, and navigate', fakeAsync(() => {
      const roomId = 'room1';
      component['selectRoom'](roomId);
      tick();
      expect(mockRoomService.getRoomDetails).toHaveBeenCalledWith(roomId);
      expect(component['selectedRoom']()).toEqual(mockRoom);
      expect(mockRouter.navigate).toHaveBeenCalledWith(['provider/patients/messages', roomId]);
    }));

    it('should handle error when fetching room details', fakeAsync(() => {
      const consoleSpy = jest.spyOn(console, 'error').mockImplementation();
      const error = new Error('Failed to fetch room');
      mockRoomService.getRoomDetails.mockReturnValue(throwError(() => error));
      const roomId = 'room1';

      component['selectRoom'](roomId);
      tick();

      expect(mockRoomService.getRoomDetails).toHaveBeenCalledWith(roomId);
      expect(component['selectedRoom']()).toBeNull();
      expect(mockRouter.navigate).not.toHaveBeenCalled();
      expect(consoleSpy).toHaveBeenCalledWith('Error selecting room:', error);
      consoleSpy.mockRestore();
    }));
  });

  it('should unsubscribe on destroy', fakeAsync(() => {
    const roomId = 'room1';
    component.ngOnInit();
    component['selectRoom'](roomId);
    tick();

    const initialUserRooms = component['userRooms']();
    const initialSelectedRoom = component['selectedRoom']();

    fixture.destroy();

    mockRoomService.getUserRooms.mockReturnValue(of([{ ...mockRoom, id: 'room2' }]));
    mockRoomService.getRoomDetails.mockReturnValue(of({ ...mockRoom, id: 'room3' }));
    component['fetchRooms']();
    component['selectRoom']('room3');
    tick();

    expect(component['userRooms']()).toEqual(initialUserRooms);
    expect(component['selectedRoom']()).toEqual(initialSelectedRoom);
  }));
});
