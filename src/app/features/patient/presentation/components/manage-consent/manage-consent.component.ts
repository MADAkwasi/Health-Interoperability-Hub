import { Component, signal } from '@angular/core';
import { SharingTableComponent } from '../sharing-table/sharing-table.component';
import { TableColumn, TableRow } from '@shared/models/sharing-table';
import { FormControl } from '@angular/forms';

@Component({
  selector: 'app-manage-consent',
  standalone: true,
  imports: [SharingTableComponent],
  templateUrl: './manage-consent.component.html',
})
export class ManageConsentComponent {
  public readonly columns = signal<TableColumn[]>([
    { key: 'provider', label: 'Provider' },
    { key: 'type', label: 'Consent Type' },
    { key: 'grantedOn', label: 'Granted On' },
    { key: 'status', label: 'Status' },
  ]);

  public readonly allRows = signal<TableRow[]>([
    { provider: 'Dr. John Doe', type: 'Full', grantedOn: '2024-06-01', status: 'Active' },
    { provider: 'Nurse Jane Smith', type: 'Partial', grantedOn: '2024-06-02', status: 'Revoked' },
    { provider: 'Dr. Alice Brown', type: 'Full', grantedOn: '2024-06-03', status: 'Active' },
    { provider: 'Admin Bob', type: 'Partial', grantedOn: '2024-06-04', status: 'Pending' },
  ]);

  public readonly searchControl = signal(new FormControl(''));

  onSearchChange(value: string) {
    this.searchControl().setValue(value);
  }

  onActionClick(event: { action: string; row: TableRow; index: number }) {
    console.warn(`Action: ${event.action}, Row:`, event.row, `Index: ${event.index}`);
  }
}
