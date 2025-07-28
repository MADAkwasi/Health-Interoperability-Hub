import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { LabResultsComponent } from '../../components/patient-records/lab-results/lab-results.component';
import { RecordsHeaderComponent } from '../../components/patient-records/records-header/records-header.component';
import { SeoService } from '@core/services/seo/seo.service';
import { PAGES_SEO_METADATA } from '@shared/constants/seo';

@Component({
  selector: 'app-lab-records',
  standalone: true,
  imports: [LabResultsComponent, RecordsHeaderComponent],
  templateUrl: './lab-records.component.html',
})
export class LabRecordsComponent implements OnInit {
  private readonly seo = inject(SeoService);
  protected readonly route = inject(ActivatedRoute);
  private readonly metadata = PAGES_SEO_METADATA.find(
    (page) => page.title === 'Lab Records - Provider',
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
