import { AfterViewInit, Component, inject, viewChild, ViewContainerRef } from '@angular/core';
import { ToastComponent } from '@libs/components/toast/toast.component';
import { ToastService } from '@libs/core/services/toast/toast.service';

@Component({
  selector: 'app-root',
  standalone: true,
  templateUrl: './app.component.html',
  imports: [ToastComponent],
})
export class AppComponent implements AfterViewInit {
  private readonly toastService = inject(ToastService);
  private readonly hostRef = inject(ViewContainerRef);
  private readonly toast = viewChild(ToastComponent);

  ngAfterViewInit(): void {
    this.toastService.register(this.toast() as ToastComponent);
  }
}
