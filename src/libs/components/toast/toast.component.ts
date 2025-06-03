import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { Toast } from '@libs/models/toast';
import { LucideAngularModule, X } from 'lucide-angular';
import { ButtonComponent } from '../button/button.component';

@Component({
  selector: 'app-toast',
  standalone: true,
  imports: [CommonModule, LucideAngularModule, ButtonComponent],
  templateUrl: './toast.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ToastComponent {
  protected readonly icons = { X };
  protected readonly toasts = signal<Toast[]>([
    {
      title: 'Action succecced',
      type: 'warning',
      id: 1,
    },
  ]);

  public addMessage(toast: Omit<Toast, 'id'>) {
    const id = Date.now();
    this.toasts.update((prev) => [...prev, { ...toast, id }]);

    setTimeout(() => this.removeToast(id), 3000);
  }

  public removeToast(id: number) {
    this.toasts.update((prev) => prev.filter((toast) => toast.id !== id));
  }

  public testFunction() {
    return;
  }
}
