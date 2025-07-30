import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  inject,
  OnInit,
  signal,
  viewChildren,
} from '@angular/core';
import { ButtonComponent } from '../button/button.component';
import { LoaderComponent } from '../loader/loader.component';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { AuthService } from '@core/services/auth/auth.service';
import { finalize } from 'rxjs';
import { endpoints } from '@shared/constants/endpoints';
import { Router } from '@angular/router';
import { ToastService } from '@core/services/toast/toast.service';
import { toastNotifications } from '@shared/constants/toast';
import { LoginMFAResponse } from '@shared/models/auth';

@Component({
  selector: 'app-mfa-page',
  standalone: true,
  imports: [ButtonComponent, LoaderComponent, ReactiveFormsModule, CommonModule],
  templateUrl: './mfa.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MfaPageComponent implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);
  private readonly toast = inject(ToastService);
  private readonly endpoints = endpoints.pages;
  protected readonly digitFields = [...Array(6).keys()];
  private readonly digitInputs = viewChildren<ElementRef<HTMLInputElement>>('digitInput');
  protected readonly isLoggingIn = signal(false);
  private readonly data = signal<LoginMFAResponse | null>(null);
  protected readonly mfaForm = this.fb.group({
    code: this.fb.array(
      Array(6)
        .fill('')
        .map(() => this.fb.control('', [Validators.required, Validators.pattern(/^\d$/)])),
    ),
  });

  ngOnInit(): void {
    const userId = localStorage.getItem('mfaData');

    if (!userId) return;
    this.data.set(JSON.parse(userId));
    localStorage.removeItem('mfaData');
  }

  protected handleInput(event: Event, index: number): void {
    const input = event.target as HTMLInputElement;
    const value = input.value;
    const inputs = this.digitInputs();

    if (value && /^\d$/.test(value) && index < inputs.length - 1) {
      inputs[index + 1].nativeElement.focus();
    }
  }

  protected handleKeydown(event: KeyboardEvent, index: number): void {
    const inputs = this.digitInputs();
    const input = event.target as HTMLInputElement;

    if (event.key === 'Backspace' && !input.value && index > 0) {
      inputs[index - 1].nativeElement.focus();
    }
  }

  protected showError(index: number): boolean {
    const control = this.mfaForm.controls.code.controls[index];
    return control.invalid && control.touched;
  }

  protected onSubmit(): void {
    if (this.mfaForm.invalid) return;

    this.isLoggingIn.set(true);
    const { messages, status } = toastNotifications;

    const token = this.mfaForm.controls.code.value.join('');
    const userId = this.data()!.userId ?? '';

    this.authService
      .verifyMfa({ userId, token })
      .pipe(finalize(() => this.isLoggingIn.set(false)))
      .subscribe({
        next: () => {
          const role = this.authService.getUserRole();
          switch (role) {
            case 'admin':
              this.router.navigate([this.endpoints.admin]);
              break;
            case 'provider':
              this.router.navigate([this.endpoints.provider]);
              break;
            case 'patient':
              this.router.navigate([this.endpoints.patient]);
              break;
            default:
              this.router.navigate([this.endpoints.unauthorized]);
          }
          this.mfaForm.reset();
        },
        error: (err) => this.toast.show(messages.loginFailed, status.error, err.error.message),
      });
  }
}
