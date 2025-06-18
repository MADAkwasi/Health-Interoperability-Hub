import { ChangeDetectionStrategy, Component, computed, input, output } from '@angular/core';
import { ButtonComponent } from '../button/button.component';
import { Patient } from '@shared/models/patient';

@Component({
  selector: 'app-table',
  standalone: true,
  imports: [ButtonComponent],
  templateUrl: './table.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TableComponent {
  public readonly headCols = input.required<string[]>();
  public readonly data = input.required<Patient[]>();
  public readonly action = output<string>();
  protected readonly viewPerPage = computed(() => this.data().slice(0, 12));

  protected getPatientInitials(firstName: string, lastName: string): string {
    return firstName[0].toUpperCase() + lastName[0].toUpperCase();
  }

  handleButtonAction(id: string) {
    this.action.emit(id);
  }
}
