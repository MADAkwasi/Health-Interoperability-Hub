import {
  ChangeDetectionStrategy,
  Component,
  computed,
  DestroyRef,
  inject,
  OnInit,
  signal,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ActivatedRoute } from '@angular/router';
import { RoomService } from '@core/services/room/room.service';
import { SeoService } from '@core/services/seo/seo.service';
import { ChatBoxComponent } from '@shared/components/chat-box/chat-box.component';
import { PAGES_SEO_METADATA } from '@shared/constants/seo';
import { PageTitles } from '@shared/models/seo';
import { Room } from '@shared/models/websocket';
import { switchMap } from 'rxjs';

@Component({
  selector: 'app-patient-message-page',
  standalone: true,
  imports: [ChatBoxComponent],
  templateUrl: './message.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MessagePageComponent implements OnInit {
  private readonly seo = inject(SeoService);
  private readonly metadata = PAGES_SEO_METADATA.find(
    (page) => page.title === PageTitles.PATIENT_MESSAGING,
  );

  private readonly route = inject(ActivatedRoute);
  private readonly destroyRef = inject(DestroyRef);
  private readonly roomService = inject(RoomService);
  protected readonly roomId = signal('');
  protected readonly selectedRoom = signal<Room | null>(null);

  protected readonly recipientInfo = computed(() => {
    const room = this.selectedRoom();
    if (!room?.participants || room.participants.length < 2) {
      return null;
    }
    return {
      isConnected: room.participants[1].active,
      name: room.participants[1].userName,
    };
  });

  ngOnInit(): void {
    this.route.params
      .pipe(
        switchMap((params) => {
          const roomId = params['roomId'];
          this.roomId.set(roomId);
          return this.roomService.getRoomDetails(roomId);
        }),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe({
        next: (room) => this.selectedRoom.set(room),
        error: (error) => console.error('Error selecting room:', error),
      });

    const { title, description, url, keywords } = this.metadata!;

    if (this.metadata) {
      this.seo.updateMetaData({
        title,
        description,
        url,
        keywords,
      });
    } else {
      this.seo.updateMetaData({
        title: PageTitles.PATIENT_MESSAGING,
        description: 'Messaging room for patient communication.',
        url: window.location.href,
        keywords: 'messaging, patient, communication',
      });
    }
  }
}
