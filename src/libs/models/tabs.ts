import { TemplateRef } from '@angular/core';

export interface Tab {
  title: string;
  content: TemplateRef<null>;
}
