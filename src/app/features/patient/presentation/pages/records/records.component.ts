import {
  ChangeDetectionStrategy,
  Component,
  computed,
  effect,
  inject,
  OnInit,
  signal,
} from '@angular/core';
import { ButtonComponent } from '@shared/components';
import { ArrowDownToLine, LucideAngularModule } from 'lucide-angular';
import { TabsComponent } from '@shared/components/tabs/tabs.component';
import { TabComponent } from '@shared/components/tab/tab.component';
import { LabResultsComponent } from '../../components/lab-results/lab-results.component';
import { LabResultsService } from '@core/services/lab-results/lab-results.service';
import { LabResultsData } from '@shared/models/labResults';
import { Store } from '@ngrx/store';
import { selectUserProfile } from '@core/store';
import { catchError, finalize } from 'rxjs';
import { ToastService } from '@core/services/toast/toast.service';
import { toastNotifications } from '@shared/constants/toast';
import { MedicationsComponent } from '../../components/medications/medications.component';
import { MedicationsService } from '@core/services/medications/medications.service';
import { MedicationsData } from '@shared/models/medications';
import { VisitHistoryComponent } from '../../components/visit-history/visit-history.component';
import { PatientVisit } from '@shared/models';
import { PatientService } from '@core/services/patient/patient.service';
import { SeoService } from '@core/services/seo/seo.service';
import { PAGES_SEO_METADATA } from '@shared/constants/seo';
import { PageTitles } from '@shared/models/seo';
import { downloadBlob } from '@shared/utils/helpers/downloader';

@Component({
  selector: 'app-records-page',
  standalone: true,
  imports: [
    ButtonComponent,
    LucideAngularModule,
    TabsComponent,
    TabComponent,
    LabResultsComponent,
    MedicationsComponent,
    VisitHistoryComponent,
  ],
  templateUrl: './records.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class RecordsPageComponent implements OnInit {
  private readonly toast = inject(ToastService);
  private readonly labResultsService = inject(LabResultsService);
  private readonly medicationService = inject(MedicationsService);
  private readonly patientService = inject(PatientService);
  private readonly store = inject(Store);
  private readonly seo = inject(SeoService);
  private readonly patient = this.store.selectSignal(selectUserProfile);
  private readonly download = downloadBlob;
  protected readonly icons = { ArrowDownToLine };
  protected readonly metadata = PAGES_SEO_METADATA.find(
    (page) => page.title === PageTitles.PATIENT_RECORDS,
  );
  protected readonly labResults = signal<LabResultsData[]>([]);
  protected readonly medications = signal<MedicationsData[]>([]);
  protected readonly visits = signal<PatientVisit[]>([]);
  private readonly patientId = computed(() => this.patient()?.userId ?? '');
  protected readonly isFetchingLabResults = signal(false);
  protected readonly isFetchingMedications = signal(false);
  protected readonly isFetchingVisits = signal(false);
  protected readonly isDownloading = signal(false);

  constructor() {
    effect(
      () => {
        this.isFetchingLabResults.set(true);
        this.isFetchingVisits.set(true);
        const id = this.patientId();

        if (id) {
          this.fetchLabResults(id);
          this.fetchMedications();
          this.fetchVisits();
        }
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
        title: PageTitles.PATIENT_RECORDS,
        description: 'View and manage your medical records, lab results, and visit history.',
        url: window.location.href,
        keywords: 'records, lab results, medications, visits',
      });
    }
  }

  private fetchLabResults(patientId: string): void {
    const { operations, status, messages } = toastNotifications;

    this.labResultsService
      .getPatientLabResults(patientId)
      .pipe(finalize(() => this.isFetchingLabResults.set(false)))
      .subscribe({
        next: (res) => this.labResults.set(res.data),
        error: () => {
          this.toast.show(operations.fail, status.error, messages.loadFailure);
          this.labResults.set([]);
        },
      });
  }

  protected fetchMedications(): void {
    const { operations, status, messages } = toastNotifications;

    if (!this.patientId()) return;

    this.isFetchingMedications.set(true);
    this.medicationService
      .getMedications(this.patientId())
      .pipe(finalize(() => this.isFetchingMedications.set(false)))
      .subscribe({
        next: (res) => this.medications.set(res.data),
        error: () => {
          this.toast.show(operations.fail, status.error, messages.loadFailure);
          this.medications.set([]);
        },
      });
  }

  private fetchVisits(): void {
    const { faildOperations, status, messages } = toastNotifications;

    this.patientService
      .getPatientVisits()
      .pipe(finalize(() => this.isFetchingVisits.set(false)))
      .subscribe({
        next: (res) => {
          this.visits.set(res.data.content);
        },
        error: () => {
          this.toast.show(faildOperations.fetch, status.error, messages.visitFetchFailure);
          this.visits.set([]);
        },
      });
  }

  protected downloadAllResults(): void {
    const { operations, status } = toastNotifications;
    this.isDownloading.set(true);

    this.labResultsService
      .downloadAllLabResults()
      .pipe(
        finalize(() => this.isDownloading.set(false)),
        catchError((err) => {
          this.toast.show(operations.fail, status.error, err.error.message);
          return [];
        }),
      )
      .subscribe((blob) => {
        this.download(blob, `all-lab-results.pdf`);
      });
  }
}
