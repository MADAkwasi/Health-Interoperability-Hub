import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject, OnInit, signal } from '@angular/core';
import { LucideAngularModule } from 'lucide-angular';
import { InputComponent } from '../input/input.component';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ButtonComponent } from '../button/button.component';
import { checkFieldErrors } from '@shared/utils/helpers/errorHandlers';
import { AuthService } from '@core/services/auth/auth.service';
import { UserRole } from '@shared/models/userRoles';
import { TicketService } from '@core/services/ticket/ticket.service';
import { finalize } from 'rxjs';
import { toastNotifications } from '@shared/constants/toast';
import { ToastService } from '@core/services/toast/toast.service';

@Component({
  selector: 'app-support-page',
  standalone: true,
  imports: [
    CommonModule,
    LucideAngularModule,
    InputComponent,
    ReactiveFormsModule,
    ButtonComponent,
  ],
  templateUrl: './support.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SupportPageComponent implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly toast = inject(ToastService);
  private readonly ticketService = inject(TicketService);
  private readonly authService = inject(AuthService);
  protected readonly checkFieldErrors = checkFieldErrors;
  protected readonly isSubmitting = signal(false);
  protected readonly userRole = signal<UserRole | null>(null);
  protected readonly ticketForm = this.fb.group({
    title: ['', [Validators.required, Validators.minLength(3)]],
    description: ['', [Validators.required, Validators.minLength(10)]],
  });

  ngOnInit(): void {
    this.userRole.set(this.authService.getUserRole());
  }

  protected onSubmit(): void {
    const { title, description } = this.ticketForm.value;

    if (!title || !description) return;

    const { operations, status, messages } = toastNotifications;
    this.isSubmitting.set(true);

    this.ticketService
      .createTicket({ title, description })
      .pipe(finalize(() => this.isSubmitting.set(false)))
      .subscribe({
        next: () => {
          this.toast.show(operations.success, status.success, messages.ticketCreated);
          this.ticketForm.reset();
        },
        error: () => this.toast.show(operations.fail, status.error, messages.ticketFailed),
      });
  }
}
