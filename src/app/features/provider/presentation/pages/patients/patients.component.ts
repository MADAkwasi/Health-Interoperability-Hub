import { ChangeDetectionStrategy, Component } from '@angular/core';
import { SettingsHeadingComponent } from '@shared/components/settings-heading/settings-heading.component';
import { ButtonComponent } from '@shared/components/button/button.component';
import { ArrowRight, LucideAngularModule, Search } from 'lucide-angular';
import { InputComponent } from '@shared/components/input/input.component';
import { SelectInputComponent } from '@shared/components/select-input/select-input.component';
import { patients } from '@shared/constants/patients';

@Component({
  selector: 'app-patients-page',
  standalone: true,
  imports: [
    SettingsHeadingComponent,
    ButtonComponent,
    LucideAngularModule,
    InputComponent,
    SelectInputComponent,
  ],
  templateUrl: './patients.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PatientsPageComponent {
  protected readonly icons = { ArrowRight, Search };
  protected readonly patients = patients;

  protected getPatientInitials(firstName: string, lastName: string): string {
    return firstName[0].toUpperCase() + lastName[0].toUpperCase();
  }
}
