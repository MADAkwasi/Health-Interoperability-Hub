import { Component, inject } from '@angular/core';
import { ImmunizationComponent } from '../../components/patient-records/immunization/immunization.component';
import { RecordsHeaderComponent } from '../../components/patient-records/records-header/records-header.component';
import { ActivatedRoute } from '@angular/router';
import { HttpClientTestingModule } from '@angular/common/http/testing';

@Component({
  selector: 'app-immunization-page',
  standalone: true,
  imports: [ImmunizationComponent, RecordsHeaderComponent, HttpClientTestingModule],
  templateUrl: './immunization-page.component.html',
})
export class ImmunizationPageComponent {
  protected readonly route = inject(ActivatedRoute);
  protected readonly patientId = this.route.snapshot.paramMap.get('id') ?? '';
}
