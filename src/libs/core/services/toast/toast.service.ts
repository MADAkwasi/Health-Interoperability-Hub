import { Injectable } from '@angular/core';
import { ToastComponent } from '@libs/components/toast/toast.component';
import { ToastType } from '@libs/models/toast';

@Injectable({
  providedIn: 'root',
})
export class ToastService {
  private toastRef?: ToastComponent;

  public register(toast: ToastComponent) {
    this.toastRef = toast;
  }

  public show(message: string, title: string, type: ToastType = 'info') {
    this.toastRef?.addMessage({ title, message, type });
  }
}
