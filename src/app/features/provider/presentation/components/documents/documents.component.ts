import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { ButtonComponent } from '@shared/components';
import { MockedDocuments } from '@shared/constants/documents';
import { DocumentsCardComponent } from './documents-card/documents-card.component';

@Component({
  selector: 'app-documents',
  standalone: true,
  imports: [ButtonComponent, CommonModule, DocumentsCardComponent],
  templateUrl: './documents.component.html',
})
export class DocumentsComponent {
  public documents = MockedDocuments;
}
