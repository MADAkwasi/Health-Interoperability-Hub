import { Component, input } from '@angular/core';
import { Document } from '@shared/models';

@Component({
  selector: 'app-documents-card',
  standalone: true,
  imports: [],
  templateUrl: './documents-card.component.html',
})
export class DocumentsCardComponent {
  public document = input<Document>();
}
