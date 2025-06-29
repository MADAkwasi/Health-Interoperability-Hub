import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { ButtonComponent } from '../button/button.component';
import { ContextHeaderComponent } from '../context-header/context-header.component';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-list-container',
  standalone: true,
  imports: [ButtonComponent, ContextHeaderComponent, CommonModule],
  templateUrl: './list-container.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ListContainerComponent {
  icon = input.required<string>();
  paginated = input<boolean>(false);
  title = input.required<string>();
  contextButtonText = input<string>('');
  contextButtonAction = output<Event>();
  subtitle = input<string>('');
  primaryButtonText = input<string>();
  primaryButtonTitle = input<string>();
  primaryButtonVariant = input<'primary' | 'secondary'>('primary');
  secondaryButtonText = input<string>();
  secondaryButtonTitle = input<string>();
  secondaryButtonVariant = input<'primary' | 'secondary'>('secondary');

  primaryButtonClick = output<Event>();
  secondaryButtonClick = output<Event>();
}
