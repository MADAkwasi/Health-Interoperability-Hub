import { Component } from '@angular/core';
import { RecordsHeaderComponent } from '../../components/patient-records/records-header/records-header.component';
import { MedicationsComponent } from '../../components/patient-records/medications/medications.component';

@Component({
  selector: 'app-medications-page',
  standalone: true,
  imports: [MedicationsComponent, RecordsHeaderComponent],
  templateUrl: './medications.component.html',
})
export class MedicationsPageComponent {}
