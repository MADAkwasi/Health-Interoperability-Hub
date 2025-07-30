import { ChangeDetectionStrategy, Component, inject, OnInit, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { TicketService } from '@core/services/ticket/ticket.service';
import { ToastService } from '@core/services/toast/toast.service';
import { ButtonComponent, InputComponent } from '@shared/components';
import { toastNotifications } from '@shared/constants/toast';
import { SupportTicket } from '@shared/models/tickets';
import { checkFieldErrors } from '@shared/utils/helpers/errorHandlers';
import { ChevronLeft, LucideAngularModule } from 'lucide-angular';
import { finalize } from 'rxjs';

@Component({
  selector: 'app-ticket-page',
  standalone: true,
  imports: [ButtonComponent, ReactiveFormsModule, InputComponent, LucideAngularModule, RouterLink],
  templateUrl: './ticket.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TicketPageComponent implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly ticketService = inject(TicketService);
  private readonly toast = inject(ToastService);
  private readonly route = inject(ActivatedRoute);
  protected readonly checkFieldErrors = checkFieldErrors;
  protected readonly icons = { ChevronLeft };
  protected readonly ticketForm = this.fb.group({
    title: this.fb.control({ value: '', disabled: true }),
    description: this.fb.control({ value: '', disabled: true }),
  });
  protected readonly ticketNumber = signal('');
  protected readonly ticket = signal<SupportTicket | null>(null);
  protected readonly isSubmitting = signal(false);
  protected readonly isFetchingTicket = signal(false);

  ngOnInit(): void {
    this.route.params.subscribe((params) => {
      const ticketNumber = params['ticketId'];
      if (ticketNumber) this.fetchTicket(ticketNumber);
    });
  }

  protected fetchTicket(ticketNumber: string): void {
    this.isFetchingTicket.set(true);

    const { operations, status, messages } = toastNotifications;

    this.ticketService
      .getTicket(ticketNumber)
      .pipe(finalize(() => this.isFetchingTicket.set(false)))
      .subscribe({
        next: (res) => {
          this.ticket.set(res);
          this.ticketForm.patchValue({
            title: res.title,
            description: res.description,
          });
        },
        error: () => this.toast.show(operations.fail, status.error, messages.ticketFetchFailure),
      });
  }

  protected onSubmit(): void {
    if (!this.ticket()) return;

    const { operations, status, messages } = toastNotifications;

    this.isSubmitting.set(true);
    const updateStatus = this.ticket()?.status === 'CLOSED' ? 'OPEN' : 'CLOSED';
    this.ticketService
      .updateTicketStatus(this.ticket()!.id, updateStatus)
      .pipe(finalize(() => this.isSubmitting.set(false)))
      .subscribe({
        error: () => this.toast.show(operations.fail, status.error, messages.ticketUpdateFailure),
      });
  }
}
