import { Component, ChangeDetectionStrategy, input, output } from '@angular/core';
import { AllegiesAndConditions } from '@shared/models';

@Component({
  selector: 'app-badge-list',
  standalone: true,
  templateUrl: './badge-list.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BadgeListComponent {
  public readonly title = input.required<string>();
  public readonly items = input<AllegiesAndConditions[]>([]);
  public readonly selectedItem = input<AllegiesAndConditions | null>(null);
  public readonly showBorder = input<boolean>(true);

  public readonly selectItem = output<AllegiesAndConditions>();
  public readonly delete = output<AllegiesAndConditions>();
  public readonly edit = output<AllegiesAndConditions>();

  protected onSelectItem(item: AllegiesAndConditions) {
    this.selectItem.emit(item);
  }

  protected onDeleteItem(item: AllegiesAndConditions) {
    this.delete.emit(item);
  }

  protected onEditItem(event: AllegiesAndConditions) {
    this.edit.emit(event);
  }
}
