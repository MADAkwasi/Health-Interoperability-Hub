import {
  ChangeDetectionStrategy,
  Component,
  computed,
  DestroyRef,
  inject,
  input,
  OnInit,
  signal,
} from '@angular/core';
import { Visit } from '@shared/models/patient';
import { ButtonComponent } from '@shared/components/button/button.component';
import { DatePipe } from '@angular/common';
import { Calendar, FileText, LucideAngularModule, User } from 'lucide-angular';
import { ActivatedRoute } from '@angular/router';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-patient-visits',
  standalone: true,
  imports: [ButtonComponent, DatePipe, LucideAngularModule],
  templateUrl: './patient-visits.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PatientVisitsComponent implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly destroyRef = inject(DestroyRef);
  protected readonly icons = { Calendar, User, FileText };
  public readonly visits = input.required<Visit[]>();
  protected readonly currentPage = signal(1);
  protected readonly pageItems = computed(() => {
    const start = (this.currentPage() - 1) * 4;
    const end = this.currentPage() * 4;
    return this.visits().slice(start, end);
  });

  ngOnInit(): void {
    this.route.queryParams.pipe(takeUntilDestroyed(this.destroyRef)).subscribe((params) => {
      const page = parseInt(params['page'] ?? '1', 10);

      this.currentPage.set(isNaN(page) || page < 1 ? 1 : page);
    });
  }
}
