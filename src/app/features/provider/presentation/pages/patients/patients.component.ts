import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { SettingsHeadingComponent } from '@shared/components/settings-heading/settings-heading.component';
import { ButtonComponent } from '@shared/components/button/button.component';
import { ArrowRight, LucideAngularModule, Search } from 'lucide-angular';
import { InputComponent } from '@shared/components/input/input.component';
import { SelectInputComponent } from '@shared/components/select-input/select-input.component';
import { patients } from '@shared/constants/patients';
import { TableComponent } from '@shared/components/table/table.component';
import { patientTableHeadColumns } from '@shared/constants/table';
import { Router } from '@angular/router';

@Component({
  selector: 'app-patients-page',
  standalone: true,
  imports: [
    SettingsHeadingComponent,
    ButtonComponent,
    LucideAngularModule,
    InputComponent,
    SelectInputComponent,
    TableComponent,
  ],
  templateUrl: './patients.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PatientsPageComponent {
  private readonly router = inject(Router);
  protected readonly icons = { ArrowRight, Search };
  protected readonly patients = patients;
  protected readonly headColumns = patientTableHeadColumns;

  handleViewRecords(id: string): void {
    this.router.navigate(['/provider/patients', id]);
  }
}
