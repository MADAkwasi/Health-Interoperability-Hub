import { Component, inject, OnInit } from '@angular/core';
import { RecordsHeaderComponent } from '../../components/patient-records/records-header/records-header.component';
import { MedicationsComponent } from '../../components/patient-records/medications/medications.component';
import { ActivatedRoute } from '@angular/router';
import { SeoService } from '@core/services/seo/seo.service';
import { PAGES_SEO_METADATA } from '@shared/constants/seo';

@Component({
  selector: 'app-medications-page',
  standalone: true,
  imports: [MedicationsComponent, RecordsHeaderComponent],
  templateUrl: './medications.component.html',
})
export class MedicationsPageComponent implements OnInit {
  private readonly seo = inject(SeoService);
  protected readonly route = inject(ActivatedRoute);
  private readonly metadata = PAGES_SEO_METADATA.find(
    (page) => page.title === 'Medications - Provider',
  );
  protected readonly patientId = this.route.snapshot.paramMap.get('id') ?? '';

  ngOnInit(): void {
    const { title, description, url, keywords } = this.metadata!;

    this.seo.updateMetaData({
      title,
      description,
      url,
      keywords,
    });
  }
}
