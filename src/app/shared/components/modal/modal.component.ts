import { Component, ChangeDetectionStrategy, input, output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ButtonComponent } from '../button/button.component';
import { LucideAngularModule, X } from 'lucide-angular';

@Component({
  selector: 'app-modal',
  standalone: true,
  imports: [CommonModule, ButtonComponent, LucideAngularModule],
  templateUrl: './modal.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ModalComponent {
  public title = input.required<string>();
  public loading = input<boolean>(false);
  public subTitle = input<string>('');
  public isOpen = input<boolean>(false);
  public closeModal = output<Event>();
  protected closeIcon = X;
  public primaryButtonText = input<string>('');
  public secondaryButtonText = input<string>('');

  public primaryButtonClick = output<Event>();
  public secondaryButtonClick = output<Event>();
}
