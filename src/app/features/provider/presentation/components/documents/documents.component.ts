import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { ButtonComponent } from '@shared/components';

@Component({
  selector: 'app-documents',
  standalone: true,
  imports: [ButtonComponent, CommonModule],
  templateUrl: './documents.component.html',
})
export class DocumentsComponent {
  public documents = [];
}
