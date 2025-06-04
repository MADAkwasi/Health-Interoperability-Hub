import { ChangeDetectionStrategy, Component, input, TemplateRef } from '@angular/core';

@Component({
  selector: 'app-tab',
  standalone: true,
  template: '',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TabComponent {
  public readonly title = input.required<string>();
  public readonly content = input.required<TemplateRef<null>>();
}
