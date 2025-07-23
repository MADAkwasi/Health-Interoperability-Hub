import { ChangeDetectionStrategy, Component, inject, OnInit } from '@angular/core';
import { FormBuilder, FormControl, ReactiveFormsModule } from '@angular/forms';
import { AdminService } from '@core/services/admin/admin.service';
import { ToastService } from '@core/services/toast/toast.service';
import { ButtonComponent } from '@shared/components';
import { SlideToggleComponent } from '@shared/components/slide-toggle/slide-toggle.component';
import { deidentificationRules } from '@shared/constants/de-identification';

@Component({
  selector: 'app-de-identification-form',
  standalone: true,
  imports: [SlideToggleComponent, ButtonComponent, ReactiveFormsModule],
  templateUrl: './de-identification-form.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DeIdentificationFormComponent implements OnInit {
  private readonly toast = inject(ToastService);
  private readonly adminService = inject(AdminService);
  private readonly fb = inject(FormBuilder);
  protected readonly deidentificationRules = deidentificationRules;
  protected readonly deidForm = this.fb.group({
    patientNamesRemove: this.fb.control(false),
    patientNamesReplace: this.fb.control(false),
    birthDatesShowYear: this.fb.control(false),
    birthDatesMask: this.fb.control(false),
    deathDatesShowYear: this.fb.control(false),
    deathDatesMask: this.fb.control(false),
    ageChangeToRange: this.fb.control(false),
    demographicsDeathDatesShowYear: this.fb.control(false),
    demographicsDeathDatesMask: this.fb.control(false),
    diagnosesGroup: this.fb.control(false),
    geographicDataGeneralize: this.fb.control(false),
    policyNumberRemove: this.fb.control(false),
    providerRemove: this.fb.control(false),
    broaderCategory: this.fb.control(false),
  });

  ngOnInit(): void {
    this.adminService.getDeIdentificationSettings().subscribe();
  }

  protected getControl(name: string): FormControl {
    return this.deidForm.get(name) as FormControl;
  }

  protected handleReset(): void {
    this.deidForm.reset();
  }
}
