import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject, OnInit } from '@angular/core';
import { SeoService } from '@core/services/seo/seo.service';
import { PAGES_SEO_METADATA } from '@shared/constants/seo';

@Component({
  selector: 'app-sharing-page',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './sharing.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SharingPageComponent implements OnInit {
  private readonly seo = inject(SeoService);
  private readonly metadata = PAGES_SEO_METADATA.find((page) => page.title === 'Sharing - Patient');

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
