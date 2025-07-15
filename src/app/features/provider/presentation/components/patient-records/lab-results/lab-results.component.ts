import { CommonModule } from '@angular/common';
import { Component, inject, input } from '@angular/core';
import { Router } from '@angular/router';
import { ListContainerComponent } from '@shared/components/list-container/list-container.component';
import { mockedUserLabResults } from '@shared/constants/user';
import { Patient } from '@shared/models/patient';

@Component({
  selector: 'app-lab-results',
  standalone: true,
  imports: [CommonModule, ListContainerComponent],
  templateUrl: './lab-results.component.html',
})
export class LabResultsComponent {
  protected labResults = mockedUserLabResults;
  public paginated = input<boolean>(false);
  public patient = input<Patient | null>(null);
  private readonly router = inject(Router);

  visitAllLabResults() {
    this.router.navigate(['/provider', 'patients', this.patient()?.id, 'lab-results']);
  }
}
