import { Component } from '@angular/core';
import { LabResultsComponent } from '../../components/patient-records/lab-results/lab-results.component';
import { RecordsHeaderComponent } from '../../components/patient-records/records-header/records-header.component';

@Component({
  selector: 'app-lap-records',
  standalone: true,
  imports: [LabResultsComponent, RecordsHeaderComponent],
  templateUrl: './lab-records.component.html',
})
export class LabRecordsComponent {}
