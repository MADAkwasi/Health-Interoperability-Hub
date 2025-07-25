import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { SharingTableComponent } from '../sharing-table/sharing-table.component';
import { TableColumn, TableRow } from '@shared/models/sharing-table';
import { FormControl } from '@angular/forms';
import { ConsentService } from '@core/services/consent/consent.service';
import { ToastService } from '@core/services/toast/toast.service';
import { ConsentBase, ConsentStatus, PageableData } from '@shared/models/consent';
import { ActivatedRoute } from '@angular/router';
import { toastNotifications, ToastStatus } from '@shared/constants/toast';

@Component({
  selector: 'app-manage-consent',
  standalone: true,
  imports: [SharingTableComponent],
  templateUrl: './manage-consent.component.html',
})
export class ManageConsentComponent implements OnInit {
  public readonly consentService = inject(ConsentService);
  public readonly toast = inject(ToastService);
  private readonly route = inject(ActivatedRoute);

  public readonly searchControl = signal(new FormControl(''));

  public readonly appointments = signal<ConsentBase[]>([]);
  public readonly totalRecords = signal<number>(0);
  public readonly numOfPages = signal<number>(1);
  public readonly currentPage = signal(0);
  public readonly loadingActiveSharing = signal<boolean>(false);
  public readonly loadingPendingSharing = signal<boolean>(false);

  public itemsPerPage = 12;

  public readonly activeSharingColumns = signal<TableColumn[]>([
    { key: 'providerName', label: 'Provider Name' },
    { key: 'providerPhoneNumber', label: 'Phone' },
    { key: 'consentedOn', label: 'Granted Date' },
    { key: 'nameRole', label: 'nameRole' },
  ]);

  public readonly pendingSharingColumns = signal<TableColumn[]>([
    { key: 'providerName', label: 'Provider Name' },
    { key: 'department', label: 'Department' },
    { key: 'phone', label: 'Phone' },
  ]);

  public readonly activeSharingData = computed(() =>
    this.appointments().map((appointment) => ({
      providerName: appointment.providerName,
      providerPhoneNumber: appointment.providerPhoneNumber,
      consentedOn: appointment.consentedOn,
      nameRole: appointment.providerDepartment,
    })),
  );
  public readonly pendingSharingData = computed(() =>
    this.appointments().map((appointment) => ({
      providerName: appointment.providerName,
      department: appointment.providerDepartment,
      phone: appointment.providerPhoneNumber,
    })),
  );

  constructor() {
    this.route.queryParams.subscribe((params) => {
      const pageNumber = parseInt(params['page'] ?? '0', 10);
      const pageSize = parseInt(params['size'] ?? this.itemsPerPage.toString(), 10);

      this.currentPage.set(pageNumber > 0 ? pageNumber - 1 : 0);
      if (pageSize > 0) this.itemsPerPage = pageSize;
      this.getPendingSharing();
    });
  }

  public getActiveSharing(): void {
    this.loadingActiveSharing.set(true);

    this.consentService.getActiveSharing().subscribe({
      next: (response) => {
        this.appointments.set(response.data.content);
        this.totalRecords.set(response.data.totalElements);
        this.numOfPages.set(response.data.totalPages);
        this.loadingActiveSharing.set(false);
      },
      error: (e) => {
        this.loadingActiveSharing.set(false);
        if (e.status === 404) {
          this.toast.show(
            toastNotifications.faildOperations.fetch,
            toastNotifications.status.error as ToastStatus,
            toastNotifications.messages.use404,
          );
          return;
        }

        this.toast.show(
          toastNotifications.faildOperations.fetch,
          toastNotifications.status.error as ToastStatus,
          toastNotifications.messages.fetchFailed,
        );
      },
    });
  }

  public getPendingSharing(): void {
    this.loadingPendingSharing.set(true);
    this.totalRecords.set(0);
    this.numOfPages.set(1);
    const queryParams: PageableData = {
      pageNumber: this.currentPage(),
      pageSize: this.itemsPerPage,
    };

    this.consentService.getPendingSharing(queryParams).subscribe({
      next: (response) => {
        this.appointments.set(response.data.content);
        this.totalRecords.set(response.data.totalElements);
        this.numOfPages.set(response.data.totalPages);
        this.loadingPendingSharing.set(false);
      },
      error: (e) => {
        this.loadingPendingSharing.set(false);
        if (e.status === 404) {
          this.toast.show(
            toastNotifications.faildOperations.fetch,
            toastNotifications.status.error as ToastStatus,
            toastNotifications.messages.use404,
          );
          return;
        }

        this.toast.show(
          toastNotifications.faildOperations.fetch,
          toastNotifications.status.error as ToastStatus,
          toastNotifications.messages.fetchFailed,
        );
      },
    });
  }

  public updateSharingStatus(id: string, status: string): void {
    this.consentService.updateSharingStatus(id, status as ConsentStatus).subscribe({
      next: () => {
        this.toast.show(
          toastNotifications.operations.update,
          toastNotifications.status.success as ToastStatus,
          toastNotifications.messages.recordUpdated,
        );
        this.getPendingSharing();
        this.getActiveSharing();
      },
      error: (e) => {
        if (e.status === 404) {
          this.toast.show(
            toastNotifications.faildOperations.update,
            toastNotifications.status.error as ToastStatus,
            e.message,
          );
          return;
        }

        this.toast.show(
          toastNotifications.faildOperations.update,
          toastNotifications.status.error as ToastStatus,
          toastNotifications.messages.updateFailed,
        );
      },
    });
  }

  onSearchChange(value: string) {
    this.searchControl().setValue(value);
  }

  onActionClick(event: { action: string; row: TableRow; index: number }) {
    console.warn(`Action: ${event.action}, Row:`, event.row, `Index: ${event.index}`);
  }

  ngOnInit(): void {
    this.getActiveSharing();
  }
}
