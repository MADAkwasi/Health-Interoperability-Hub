import { ChangeDetectionStrategy, Component, input } from '@angular/core';

@Component({
  selector: 'app-context-header',
  standalone: true,
  imports: [],
  templateUrl: './context-header.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ContextHeaderComponent {
  public icon = input.required<string>();
  public title = input.required<string>();
  public subtitle = input.required<string>();
  public iconSize = input<number>(24);

  getIconStyle(): string {
    return `width: ${this.iconSize()}px; height: ${this.iconSize()}px;`;
  }
}
