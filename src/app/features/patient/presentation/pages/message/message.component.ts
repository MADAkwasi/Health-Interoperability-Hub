import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ChatBoxComponent } from '@shared/components/chat-box/chat-box.component';

@Component({
  selector: 'app-patient-message-page',
  standalone: true,
  imports: [ChatBoxComponent],
  templateUrl: './message.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MessagePageComponent {}
