import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  inject,
  OnInit,
  signal,
  computed,
} from '@angular/core';
import { ButtonComponent, InputComponent } from '@shared/components';
import { LucideAngularModule, Search } from 'lucide-angular';
import { FormControl } from '@angular/forms';
import { RoomService } from '@core/services/room/room.service';
import { Room } from '@shared/models/websocket';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router, RouterOutlet, NavigationEnd } from '@angular/router';
import { getInitials } from '@shared/utils/helpers/formatting';
import { CommonModule } from '@angular/common';
import { filter } from 'rxjs';

@Component({
  selector: 'app-patient-message-page',
  standalone: true,
  imports: [InputComponent, LucideAngularModule, ButtonComponent, RouterOutlet, CommonModule],
  templateUrl: './message.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MessagePageComponent implements OnInit {
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);
  private readonly destroyRef = inject(DestroyRef);
  private readonly roomService = inject(RoomService);

  protected readonly icons = { Search };
  protected readonly searchKeyword = new FormControl('');
  protected readonly userRooms = signal<Room[]>([]);
  protected readonly selectedRoomId = signal<string | null>(null);
  protected readonly getInitials = getInitials;

  protected readonly selectedRoom = computed(() => {
    const roomId = this.selectedRoomId();
    const rooms = this.userRooms();
    return roomId ? rooms.find((room) => room.id === roomId) : null;
  });

  ngOnInit(): void {
    this.setupRouteListener();
    this.fetchRooms();
  }

  private setupRouteListener(): void {
    this.route.firstChild?.paramMap
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((params) => {
        const roomId = params.get('roomId');
        if (roomId) this.selectedRoomId.set(roomId);
      });

    this.router.events
      .pipe(
        filter((event) => event instanceof NavigationEnd),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe(() => {
        const childParams = this.route.firstChild?.snapshot.paramMap;
        const roomId = childParams?.get('roomId');

        if (roomId) this.selectedRoomId.set(roomId);
        else if (!this.route.firstChild) this.selectedRoomId.set(null);
      });
  }

  protected fetchRooms(): void {
    this.roomService
      .getUserRooms()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (rooms) => {
          this.userRooms.set(rooms);
          if (this.selectedRoomId() && !this.selectedRoom()) {
            const room = rooms.find((r) => r.id === this.selectedRoomId());
            if (!room) this.fetchRoomDetails(this.selectedRoomId()!);
          }
        },
        error: (error) => console.error('Error fetching rooms:', error),
      });
  }

  private fetchRoomDetails(roomId: string): void {
    this.roomService
      .getRoomDetails(roomId)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (room) => this.userRooms.update((rooms) => [...rooms, room]),
        error: (error) => console.error('Error fetching room details:', error),
      });
  }

  protected selectRoom(roomId: string): void {
    this.selectedRoomId.set(roomId);
    this.router.navigate(['provider/patients/messages', roomId]);
  }
}
