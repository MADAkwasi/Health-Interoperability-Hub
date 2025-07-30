import {
  ChangeDetectionStrategy,
  Component,
  computed,
  effect,
  inject,
  OnInit,
  signal,
} from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { Router, RouterLink } from '@angular/router';

import { finalize } from 'rxjs';
import { Store } from '@ngrx/store';

import { ListContainerComponent } from '@shared/components';
import { PatientHomeCards } from '@shared/constants/patientHome';
import { toastNotifications } from '@shared/constants/toast';
import { PatientVisit, RecentActivities } from '@shared/models';

import { selectUserProfile } from '@core/store';
import { TabsService } from '@core/services/tab/tab.service';
import { PatientService } from '@core/services/patient/patient.service';
import { MedicationsService } from '@core/services/medications/medications.service';
import { ToastService } from '@core/services/toast/toast.service';
import { ThemedLoaderComponent } from '@shared/components/themed-loader/themed-loader.component';
import { MedicationsData } from '@shared/models/medications';
import { endpoints } from '@shared/constants/endpoints';
import { SeoService } from '@core/services/seo/seo.service';
import { PAGES_SEO_METADATA } from '@shared/constants/seo';
import { PageTitles } from '@shared/models/seo';

@Component({
  selector: 'app-home-page',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    ListContainerComponent,
    DatePipe,
    ThemedLoaderComponent,
    DatePipe,
  ],
  templateUrl: './home.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HomePageComponent implements OnInit {
  private readonly toast = inject(ToastService);
  private readonly store = inject(Store);
  private readonly patientService = inject(PatientService);
  private readonly medicationService = inject(MedicationsService);
  private readonly tabsService = inject(TabsService);
  private readonly router = inject(Router);

  private readonly seo = inject(SeoService);
  private readonly metadata = PAGES_SEO_METADATA.find(
    (page) => page.title === PageTitles.PATIENT_HOME,
  );
  private readonly toastConfig = toastNotifications;
  private readonly endpoints = endpoints.pages;

  protected readonly user = this.store.selectSignal(selectUserProfile);
  protected readonly cards = signal(PatientHomeCards);
  protected readonly appointments = signal<PatientVisit[]>([]);
  protected readonly medications = signal<MedicationsData[]>([]);
  protected readonly activities = signal<RecentActivities[]>([]);

  protected readonly isFetchingAppointments = signal(false);
  protected readonly isFetchingMedications = signal(false);
  protected readonly isFetchingActivities = signal(false);

  protected readonly isLoading = computed(
    () => this.isFetchingAppointments() || this.isFetchingMedications(),
  );

  constructor() {
    effect(
      () => {
        this.isFetchingAppointments.set(true);
        this.isFetchingMedications.set(true);
        this.isFetchingActivities.set(true);

        if (!this.user()) return;

        this.fetchUpcomingAppointments();
        this.fetchActivities();
        this.fetchMedications(this.user()?.userId ?? '');
      },
      { allowSignalWrites: true },
    );
  }

  ngOnInit(): void {
    const { title, description, url, keywords } = this.metadata!;
    if (this.metadata) {
      this.seo.updateMetaData({
        title,
        description,
        url,
        keywords,
      });
    } else {
      this.seo.updateMetaData({
        title: PageTitles.PATIENT_HOME,
        description: 'Welcome to your patient portal home page.',
        url: window.location.href,
        keywords: 'patient, home, portal',
      });
    }
  }

  protected handleAppointmentNavigate(): void {
    this.router.navigate([this.endpoints.patientAppointments]);
  }

  protected handleMedicationsNavigate(): void {
    this.tabsService.setActiveTab(1);
    this.router.navigate([this.endpoints.patientRecords]);
  }

  private fetchUpcomingAppointments(): void {
    const { faildOperations, messages, status } = this.toastConfig;

    this.patientService
      .getUpcomingPatientVisits()
      .pipe(finalize(() => this.isFetchingAppointments.set(false)))
      .subscribe({
        next: (res) => this.appointments.set(res.data),
        error: () => {
          this.toast.show(faildOperations.fetch, status.error, messages.visitFetchFailure);
          this.appointments.set([]);
        },
      });
  }

  private fetchMedications(userId: string): void {
    const { faildOperations, messages, status } = this.toastConfig;

    this.medicationService
      .getMedications(userId)
      .pipe(finalize(() => this.isFetchingMedications.set(false)))
      .subscribe({
        next: (res) => this.medications.set(res.data),
        error: () => {
          this.toast.show(faildOperations.fetch, status.error, messages.medicationsFetchFailure);
          this.medications.set([]);
        },
      });
  }

  private fetchActivities(): void {
    const { faildOperations, messages, status } = this.toastConfig;

    this.patientService
      .getRecentActivities()
      .pipe(finalize(() => this.isFetchingActivities.set(false)))
      .subscribe({
        next: (res) => this.activities.set(res),
        error: () => {
          this.toast.show(faildOperations.fetch, status.error, messages.activitiesFetchFailure);
          this.activities.set([]);
        },
      });
  }
}
