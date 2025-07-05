import { Component, input, computed } from '@angular/core';
import { Document } from '@shared/models';
import { formatDate } from '@shared/utils/helpers/dates';
import { ButtonComponent } from '../../../../../../shared/components/button/button.component';

@Component({
  selector: 'app-documents-card',
  standalone: true,
  imports: [ButtonComponent],
  templateUrl: './documents-card.component.html',
})
export class DocumentsCardComponent {
  public document = input<Document>();
  public formattedDate = computed(() => {
    const doc = this.document();
    return doc?.uploadDate ? formatDate(Date.now().toString()) : '';
  });
}
