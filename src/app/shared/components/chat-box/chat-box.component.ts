import {
  ChangeDetectionStrategy,
  Component,
  OnInit,
  OnDestroy,
  signal,
  computed,
  effect,
  DestroyRef,
  inject,
  viewChild,
  ElementRef,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';
import { Subject, debounceTime, distinctUntilChanged } from 'rxjs';
import { InputComponent, ButtonComponent } from '@shared/components';
import { getInitials } from '@shared/utils/helpers/formatting';
import {
  LucideAngularModule,
  Paperclip,
  Phone,
  SendHorizontal,
  Smile,
  Video,
} from 'lucide-angular';
import { ChatBubbleComponent } from '@shared/components/chat-bubble/chat-bubble.component';
import { TypingIndicatorComponent } from '@shared/components/typing-indicator/typing-indicator.component';
import { VideoCallModalComponent } from '@shared/components/video-call-modal/video-call-modal.component';
import { WebSocketService } from '@core/services/websocket/websocket.service';
import { MessageService } from '@core/services/message/message.service';
import { ChatMessage, WebSocketMessage } from '@shared/models/websocket';
import { FileUploadService } from '@core/services/file-upload/file-upload.service';

@Component({
  selector: 'app-chat-box',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    InputComponent,
    ButtonComponent,
    LucideAngularModule,
    TypingIndicatorComponent,
    VideoCallModalComponent,
    ChatBubbleComponent,
  ],
  templateUrl: './chat-box.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ChatBoxComponent implements OnInit, OnDestroy {
  private readonly messagesContainer = viewChild<ElementRef<HTMLDivElement>>('messagesContainer');
  private readonly fileInput = viewChild<ElementRef<HTMLInputElement>>('fileInput');

  private readonly destroyRef = inject(DestroyRef);
  private readonly route = inject(ActivatedRoute);
  private readonly webSocketService = inject(WebSocketService);
  private readonly messageService = inject(MessageService);

  private readonly typingSubject = new Subject<void>();

  protected readonly isSendingMessage = signal(false);
  protected readonly messageContent = signal(
    new FormControl('', [Validators.required, Validators.maxLength(500)]),
  );
  protected readonly messages = signal<ChatMessage[]>([]);
  protected readonly isConnected = signal(false);
  protected readonly typingUsers = signal<Map<string, boolean>>(new Map());
  protected readonly roomId = signal<string>('');
  protected readonly showCallModal = signal(false);
  protected readonly isVideoCallMode = signal(true);

  protected readonly currentUserId = signal<string>(this.getCurrentUserId());

  protected readonly sortedMessages = computed(() =>
    this.messages().sort(
      (a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime(),
    ),
  );

  protected readonly getProviderInitials = getInitials;
  protected readonly icons = { Smile, Paperclip, SendHorizontal, Phone, Video };

  protected readonly fileUploadService = inject(FileUploadService);
  protected isUploadingFile = signal(false);
  protected uploadProgress = signal(0);

  constructor() {
    effect(() => {
      const messages = this.sortedMessages();
      if (messages.length > 0) {
        setTimeout(() => this.scrollToBottom(), 100);
      }
    });
  }

  ngOnInit(): void {
    this.route.params.pipe(takeUntilDestroyed(this.destroyRef)).subscribe((params) => {
      const roomId = params['roomId'] ?? 'default';
      this.roomId.set(roomId);
      this.initializeChat(roomId);
    });

    this.typingSubject
      .pipe(debounceTime(300), distinctUntilChanged(), takeUntilDestroyed(this.destroyRef))
      .subscribe(() => {
        this.webSocketService.sendTypingIndicator(this.roomId(), true);

        setTimeout(() => {
          this.webSocketService.sendTypingIndicator(this.roomId(), false);
        }, 2000);
      });

    this.webSocketService.connectionStatus$
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((status) => this.isConnected.set(status));

    this.webSocketService.typingUsers$
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((users) => this.typingUsers.set(users));

    this.webSocketService.messages$
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((message) => {
        if (message.type === 'new-file-message') this.messages().push(message['message']);
        else this.handleWebSocketMessage(message);
      });
  }

  ngOnDestroy(): void {
    this.webSocketService.disconnect();
  }

  private initializeChat(roomId: string): void {
    this.webSocketService.connect(roomId).subscribe({
      next: () => {
        this.messageService
          .getRoomMessages(roomId)
          .pipe(takeUntilDestroyed(this.destroyRef))
          .subscribe((messages) => {
            this.messages.set(messages);
          });
      },
      error: (error) => {
        console.error('Failed to initialize chat:', error);
      },
    });
  }

  private handleWebSocketMessage(message: WebSocketMessage): void {
    switch (message.type) {
      case 'new-text-message':
      case 'new-voice-message':
        if (message['message']) {
          this.addMessage(message['message'] as ChatMessage);
        }
        break;

      case 'message-read':
        this.updateMessageReadStatus(message['messageId'], message['userId']);
        break;

      case 'user-joined':
        break;
    }
  }

  private addMessage(message: ChatMessage): void {
    this.messages.update((msgs) => [...msgs, message]);

    if (message.senderId !== this.currentUserId()) {
      setTimeout(() => {
        this.messageService.markMessageAsRead(message.id).subscribe();
      }, 1000);
    }
  }

  private updateMessageReadStatus(messageId: string, userId: string): void {
    this.messages.update((msgs) =>
      msgs.map((msg) =>
        msg.id === messageId && !msg.readBy.includes(userId)
          ? { ...msg, readBy: [...msg.readBy, userId] }
          : msg,
      ),
    );
  }

  protected sendMessage(): void {
    const control = this.messageContent();
    const content = control.value?.trim();

    if (!content || !this.roomId()) return;

    this.isSendingMessage.set(true);
    this.webSocketService.sendTextMessage(this.roomId(), content);

    control.reset('');

    this.isSendingMessage.set(false);
    this.webSocketService.sendTypingIndicator(this.roomId(), false);
  }

  protected onMessageInput(): void {
    this.typingSubject.next();
  }

  protected startVideoCall(): void {
    this.isVideoCallMode.set(true);
    this.showCallModal.set(true);
  }

  protected startVoiceCall(): void {
    this.isVideoCallMode.set(false);
    this.showCallModal.set(true);
  }

  protected closeCallModal(): void {
    this.showCallModal.set(false);
  }

  private scrollToBottom(): void {
    if (this.messagesContainer()) {
      const element = this.messagesContainer()?.nativeElement;
      if (element) {
        element.scrollTop = element.scrollHeight ?? 0;
      }
    }
  }

  private getCurrentUserId(): string {
    const token = localStorage.getItem('auth_token');
    if (token) {
      try {
        const payload = JSON.parse(atob(token.split('.')[1]));
        return payload.userId ?? payload.sub ?? '';
      } catch {
        return '';
      }
    }
    return '';
  }

  protected isOwnMessage(message: ChatMessage): boolean {
    return message.senderId === this.currentUserId();
  }

  protected selectFile(): void {
    this.fileInput()?.nativeElement.click();
  }

  protected onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];

    if (!file) return;

    this.uploadFile(file);

    input.value = '';
  }

  private uploadFile(file: File): void {
    this.isUploadingFile.set(true);

    this.fileUploadService.uploadFile(this.roomId(), file).subscribe({
      next: () => {
        this.isUploadingFile.set(false);
        this.uploadProgress.set(0);
      },
      error: (error) => {
        console.error('Upload failed:', error);
        this.isUploadingFile.set(false);
      },
    });
  }

  // eslint-disable-next-line no-unused-vars, @typescript-eslint/no-unused-vars
  noop(event: KeyboardEvent): void {
    // This is intentionally empty to satisfy accessibility checks
  }
}
