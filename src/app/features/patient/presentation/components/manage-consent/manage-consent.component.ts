import { Component, computed, inject, OnInit, signal, OnDestroy } from '@angular/core';
import { SharingTableComponent } from '../sharing-table/sharing-table.component';
import { TableColumn, TableRow } from '@shared/models/sharing-table';
import { FormControl } from '@angular/forms';
import { ConsentService } from '@core/services/consent/consent.service';
import { ToastService } from '@core/services/toast/toast.service';
import { ConsentBase, ConsentStatus, PageableData } from '@shared/models/consent';
import { ActivatedRoute } from '@angular/router';
import { toastNotifications, ToastStatus } from '@shared/constants/toast';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-manage-consent',
  standalone: true,
  imports: [SharingTableComponent],
  templateUrl: './manage-consent.component.html',
})
export class ManageConsentComponent implements OnInit, OnDestroy {
  private readonly consentService = inject(ConsentService);
  private readonly toast = inject(ToastService);
  private readonly route = inject(ActivatedRoute);

  private readonly subscriptions = new Subscription();

  private readonly searchControl = signal(new FormControl(''));
  protected readonly pendingConsents = signal<ConsentBase[]>([]);
  protected readonly ActiveConsents = signal<ConsentBase[]>([]);
  protected readonly totalRecords = signal<number>(0);
  protected readonly numOfPages = signal<number>(1);
  protected readonly currentPage = signal(0);
  protected readonly loadingActiveSharing = signal<boolean>(false);
  protected readonly loadingPendingSharing = signal<boolean>(false);
  protected readonly updatingIds = signal<number[]>([]);
  protected readonly activeSharingColumns = signal<TableColumn[]>([
    { key: 'providerName', label: 'Provider Name' },
    { key: 'providerPhoneNumber', label: 'Phone' },
    { key: 'consentedOn', label: 'Granted Date' },
    { key: 'nameRole', label: 'nameRole' },
  ]);
  protected readonly pendingSharingColumns = signal<TableColumn[]>([
    { key: 'providerName', label: 'Provider Name' },
    { key: 'department', label: 'Department' },
    { key: 'phone', label: 'Phone' },
  ]);

  protected readonly activeSharingData = computed(() =>
    this.ActiveConsents().map((consent) => ({
      providerName: consent.providerName,
      providerPhoneNumber: consent.providerPhoneNumber,
      consentedOn: consent.consentedOn ? new Date(consent.consentedOn).toLocaleDateString() : '',
      nameRole: consent.providerDepartment,
      id: consent.id,
      providerId: consent.providerId,
    })),
  );
  protected readonly pendingSharingData = computed(() =>
    this.pendingConsents().map((consent) => ({
      providerName: consent.providerName,
      department: consent.providerDepartment,
      phone: consent.providerPhoneNumber,
      id: consent.id,
      providerId: consent.providerId,
    })),
  );

  private itemsPerPage = 6;

  constructor() {
    const routeSub = this.route.queryParams.subscribe((params) => {
      const pageNumber = parseInt(params['page'] ?? '0', 10);
      const pageSize = parseInt(params['size'] ?? this.itemsPerPage.toString(), 10);

      this.currentPage.set(pageNumber > 0 ? pageNumber - 1 : 0);
      if (pageSize > 0) this.itemsPerPage = pageSize;
      this.getPendingSharing();
    });

    const searchSub = this.searchControl().valueChanges.subscribe(() => {
      this.getPendingSharing();
    });

    this.subscriptions.add(routeSub);
    this.subscriptions.add(searchSub);
  }

  private fetchData() {
    this.getActiveSharing();
    this.getPendingSharing();
  }

  protected getActiveSharing(): void {
    this.loadingActiveSharing.set(true);
    this.consentService.getActiveSharing().subscribe({
      next: (response) => {
        this.ActiveConsents.set(response.data.content);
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

  protected getPendingSharing(): void {
    this.loadingPendingSharing.set(true);
    this.totalRecords.set(0);
    this.numOfPages.set(1);
    const queryParams: PageableData = {
      pageNumber: this.currentPage(),
      pageSize: this.itemsPerPage,
      providerName: this.searchControl().value?.trim() ?? undefined,
    };

    this.consentService.getPendingSharing(queryParams).subscribe({
      next: (response) => {
        this.pendingConsents.set(response.data.content);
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

  protected onSearchChange(value: string) {
    this.searchControl().setValue(value);
  }

  protected onActionClick(event: { action: string; row: TableRow; index: number }) {
    const consentId = event.row['id'] as number;
    this.updatingIds.update((ids) => [...ids, consentId]);
    const isActiveConsent = this.ActiveConsents().some((consent) => consent.id === consentId);
    const isPendingConsent = this.pendingConsents().some((consent) => consent.id === consentId);

    this.consentService
      .updateSharingStatus(
        consentId,
        event.row['providerId'] as string,
        event.action as ConsentStatus,
      )
      .subscribe({
        next: () => {
          this.toast.show(
            toastNotifications.operations.update,
            toastNotifications.status.success as ToastStatus,
            toastNotifications.messages.recordUpdated,
          );
          if (isActiveConsent) {
            this.ActiveConsents.update((consents) =>
              consents.filter((consent) => consent.id !== consentId),
            );
            this.getPendingSharing();
            this.consentService.clearCache().subscribe();
          } else if (isPendingConsent) {
            this.pendingConsents.update((consents) =>
              consents.filter((consent) => consent.id !== consentId),
            );
            this.getActiveSharing();
          }

          this.updatingIds.update((ids) => ids.filter((id) => id !== consentId));
        },
        error: (e) => {
          this.updatingIds.update((ids) => ids.filter((id) => id !== consentId));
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

  ngOnInit(): void {
    this.fetchData();
  }
  ngOnDestroy(): void {
    this.subscriptions.unsubscribe();
  }
}
