import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { FormControl, Validators } from '@angular/forms';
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

@Component({
  selector: 'app-message-page',
  standalone: true,
  imports: [InputComponent, ButtonComponent, LucideAngularModule],
  templateUrl: './message.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MessagePageComponent {
  protected readonly isSendingMessage = signal(false);
  protected readonly messageContent = signal(
    new FormControl('', [Validators.required, Validators.maxLength(500)]),
  );
  protected readonly getProviderInitials = getInitials;
  protected readonly icons = { Smile, Paperclip, SendHorizontal, Phone, Video };
}
