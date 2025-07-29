import { ChangeDetectionStrategy, Component, inject, OnInit, signal } from '@angular/core';
import { TicketService } from '@core/services/ticket/ticket.service';
import { ToastService } from '@core/services/toast/toast.service';
import { toastNotifications } from '@shared/constants/toast';
import { SupportTicket } from '@shared/models/tickets';
import { finalize } from 'rxjs';
import { DatePipe } from '@angular/common';
import { ThemedLoaderComponent } from '@shared/components/themed-loader/themed-loader.component';
import { Router } from '@angular/router';
import { endpoints } from '@shared/constants/endpoints';

@Component({
  selector: 'app-support-page',
  standalone: true,
  imports: [DatePipe, ThemedLoaderComponent],
  templateUrl: './support.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SupportPageComponent implements OnInit {
  private readonly router = inject(Router);
  private readonly ticketService = inject(TicketService);
  private readonly toast = inject(ToastService);
  private readonly endpoints = endpoints.pages;
  protected readonly tickets = signal<SupportTicket[]>([]);
  protected readonly isFetchingTickets = signal(false);

  ngOnInit(): void {
    this.isFetchingTickets.set(true);

    const { operations, status, messages } = toastNotifications;

    this.ticketService
      .getAllTickets()
      .pipe(finalize(() => this.isFetchingTickets.set(false)))
      .subscribe({
        next: (res) => this.tickets.set(res),
        error: () => this.toast.show(operations.fail, status.error, messages.ticketFetchFailure),
      });
  }

  protected handleNavigation(ticketNumber: string): void {
    this.router.navigate([this.endpoints.adminTicketInfo, ticketNumber]);
  }
}
