import { ChangeDetectionStrategy, Component, inject, OnInit, signal } from '@angular/core';
import { TicketService } from '@core/services/ticket/ticket.service';
import { ToastService } from '@core/services/toast/toast.service';
import { toastNotifications } from '@shared/constants/toast';
import { SupportTicket } from '@shared/models/tickets';
import { finalize } from 'rxjs';
import { ThemedLoaderComponent } from '../themed-loader/themed-loader.component';
import { LucideAngularModule, Trash2 } from 'lucide-angular';
import { ButtonComponent } from '../button/button.component';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-tickets-page',
  standalone: true,
  imports: [ThemedLoaderComponent, LucideAngularModule, ButtonComponent, CommonModule],
  templateUrl: './tickets.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TicketsPageComponent implements OnInit {
  private readonly ticketService = inject(TicketService);
  private readonly toast = inject(ToastService);
  protected readonly isFetchingTickets = signal(false);
  protected readonly icons = { Trash2 };
  protected readonly tickets = signal<SupportTicket[]>([]);

  ngOnInit(): void {
    this.fetchTickets();
  }

  protected fetchTickets(): void {
    this.isFetchingTickets.set(true);

    const { operations, status, messages } = toastNotifications;

    this.ticketService
      .getUserTickets()
      .pipe(finalize(() => this.isFetchingTickets.set(false)))
      .subscribe({
        next: (res) => this.tickets.set(res),
        error: () => this.toast.show(operations.fail, status.error, messages.ticketFetchFailure),
      });
  }
}
