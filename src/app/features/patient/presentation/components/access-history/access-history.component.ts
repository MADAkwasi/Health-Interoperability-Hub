import { Component, signal } from '@angular/core';
import { SharingTableComponent } from '../sharing-table/sharing-table.component';
import { FormControl } from '@angular/forms';

@Component({
  selector: 'app-access-history',
  standalone: true,
  imports: [SharingTableComponent],
  templateUrl: './access-history.component.html',
})
export class AccessHistoryComponent {
  public readonly searchControl = signal(new FormControl(''));

  onSearchChange(value: string) {
    this.searchControl().setValue(value);
  }
}
