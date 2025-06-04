import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';

@Component({
  selector: 'app-button',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './button.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ButtonComponent {
  public readonly disabled = input<boolean>(false);
  public readonly variant = input<'primary' | 'secondary' | 'tertiary'>('primary');
  public readonly title = input.required<string>();
  public readonly customStyles = input<string>('');
  public readonly type = input<'button' | 'submit'>('button');
  public clickEvent = output<Event>();

  protected handleClick(event: Event) {
    this.clickEvent.emit(event);
  }
}
