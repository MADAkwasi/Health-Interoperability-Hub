import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  inject,
  OnInit,
  signal,
} from '@angular/core';
import { ButtonComponent, InputComponent } from '@shared/components';
import { LucideAngularModule, Search } from 'lucide-angular';
import { FormControl } from '@angular/forms';
import { RoomService } from '@core/services/room/room.service';
import { Room } from '@shared/models/websocket';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Router, RouterOutlet } from '@angular/router';
import { getInitials } from '@shared/utils/helpers/formatting';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-patient-message-page',
  standalone: true,
  imports: [InputComponent, LucideAngularModule, ButtonComponent, RouterOutlet, CommonModule],
  templateUrl: './message.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MessagePageComponent implements OnInit {
  private readonly router = inject(Router);
  private readonly destroyRef = inject(DestroyRef);
  private readonly roomService = inject(RoomService);
  protected readonly icons = { Search };
  protected readonly searchKeyword = signal(new FormControl(''));
  protected readonly userRooms = signal<Room[]>([]);
  protected readonly selectedRoom = signal<Room | null>(null);
  protected readonly getInitials = getInitials;

  ngOnInit(): void {
    this.fetchRooms();
  }

  protected fetchRooms(): void {
    this.roomService
      .getUserRooms()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (rooms) => this.userRooms.set(rooms),
        error: (error) => console.error('Error fetching rooms:', error),
      });
  }

  protected selectRoom(roomId: string): void {
    this.roomService
      .getRoomDetails(roomId)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (room) => {
          this.selectedRoom.set(room);
          this.router.navigate(['provider/patients/messages', room.id]);
        },
        error: (error) => console.error('Error selecting room:', error),
      });
  }
}
