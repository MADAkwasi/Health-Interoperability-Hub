import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { Toast } from '@libs/models/toast';

@Component({
  selector: 'app-toast',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './toast.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ToastComponent {
  toasts = signal<Toast[]>([{ title: 'Action succecced', message: 'Done', type: 'error', id: 1 }]);

  public addMessage(toast: Omit<Toast, 'id'>) {
    const id = Date.now();
    this.toasts.update((prev) => [...prev, { ...toast, id }]);

    setTimeout(() => this.removeToast(id), 3000);
  }

  public removeToast(id: number) {
    this.toasts.update((prev) => prev.filter((toast) => toast.id !== id));
  }
}
