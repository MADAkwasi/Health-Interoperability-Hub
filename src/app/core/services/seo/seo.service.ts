import { inject, Injectable } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';

@Injectable({
  providedIn: 'root',
})
export class SeoService {
  private readonly titleService = inject(Title);
  private readonly metaService = inject(Meta);

  updateMetaData({
    title,
    description,
    image,
    url,
    keywords,
  }: {
    title: string;
    description: string;
    image?: string;
    url?: string;
    keywords?: string;
  }) {
    this.titleService.setTitle(title);

    this.metaService.updateTag({ name: 'description', content: description });
    this.metaService.updateTag({ name: 'keywords', content: keywords ?? '' });
    this.metaService.updateTag({ name: 'author', content: 'Amalitech Team' });

    this.metaService.updateTag({ property: 'og:title', content: title });
    this.metaService.updateTag({ property: 'og:description', content: description });
    if (image) {
      this.metaService.updateTag({ property: 'og:image', content: image });
    }
    if (url) {
      this.metaService.updateTag({ property: 'og:url', content: url });
    }
  }
}
