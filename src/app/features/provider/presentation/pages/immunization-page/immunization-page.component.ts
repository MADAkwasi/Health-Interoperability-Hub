import { Component, inject, OnInit } from '@angular/core';
import { ImmunizationComponent } from '../../components/patient-records/immunization/immunization.component';
import { RecordsHeaderComponent } from '../../components/patient-records/records-header/records-header.component';
import { ActivatedRoute } from '@angular/router';
import { SeoService } from '@core/services/seo/seo.service';
import { PAGES_SEO_METADATA } from '@shared/constants/seo';

@Component({
  selector: 'app-immunization-page',
  standalone: true,
  imports: [ImmunizationComponent, RecordsHeaderComponent],
  templateUrl: './immunization-page.component.html',
})
export class ImmunizationPageComponent implements OnInit {
  private readonly seo = inject(SeoService);
  protected readonly route = inject(ActivatedRoute);
  private readonly metadata = PAGES_SEO_METADATA.find(
    (page) => page.title === 'Immunizations - Provider',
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
