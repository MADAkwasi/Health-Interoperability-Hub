import { ChangeDetectionStrategy, Component, inject, input } from '@angular/core';
import { InputComponent } from '@shared/components/input/input.component';
import { ButtonComponent } from '@shared/components/button/button.component';
import { Visit } from '@shared/models/patient';
import { DatePipe } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { LoaderComponent } from '@shared/components/loader/loader.component';
import { ChevronDown, LucideAngularModule } from 'lucide-angular';

@Component({
  selector: 'app-patient-notes',
  standalone: true,
  imports: [
    InputComponent,
    ButtonComponent,
    DatePipe,
    ReactiveFormsModule,
    LoaderComponent,
    LucideAngularModule,
  ],
  templateUrl: './patient-notes.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PatientNotesComponent {
  private readonly fb = inject(FormBuilder);
  protected readonly icons = { ChevronDown };
  public readonly visits = input.required<Visit[]>();

  protected readonly noteForm = this.fb.group({
    title: this.fb.control('', [Validators.required]),
    note: this.fb.control('', [Validators.required]),
  });
}
