import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject, OnInit, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AuthService } from '@core/services/auth/auth.service';
import { UserRole } from '@shared/models/userRoles';
import { ChevronLeft, LucideAngularModule } from 'lucide-angular';
import { InputComponent } from '../input/input.component';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ButtonComponent } from '../button/button.component';
import { checkFieldErrors } from '@shared/utils/helpers/errorHandlers';

@Component({
  selector: 'app-support-page',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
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
  private readonly authService = inject(AuthService);
  protected readonly userRole = signal<UserRole | null>(null);
  protected readonly checkFieldErrors = checkFieldErrors;
  protected readonly icons = { ChevronLeft };
  protected readonly ticketForm = this.fb.group({
    title: ['', [Validators.required, Validators.minLength(3)]],
    description: ['', [Validators.required, Validators.minLength(10)]],
  });

  ngOnInit(): void {
    this.userRole.set(this.authService.getUserRole());
  }
}
