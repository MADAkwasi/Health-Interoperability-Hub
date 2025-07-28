import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { VitalsHistoryComponent } from '../../components/patient-records/vitals-history/vitals-history.component';
import { RecordsHeaderComponent } from '../../components/patient-records/records-header/records-header.component';
import { SeoService } from '@core/services/seo/seo.service';
import { PAGES_SEO_METADATA } from '@shared/constants/seo';

@Component({
  selector: 'app-vitals-record',
  standalone: true,
  imports: [VitalsHistoryComponent, RouterModule, RecordsHeaderComponent],
  templateUrl: './vitals-record.component.html',
})
export class VitalsRecordComponent implements OnInit {
  protected readonly route = inject(ActivatedRoute);
  private readonly seo = inject(SeoService);
  private readonly metadata = PAGES_SEO_METADATA.find(
    (page) => page.title === 'Vitals Record - Provider',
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
