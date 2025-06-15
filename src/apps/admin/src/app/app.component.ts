import { AfterViewInit, Component, inject, viewChild } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ToastComponent } from '@libs/components/toast/toast.component';
import { ToastService } from '@libs/core/services/toast/toast.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ToastComponent, RouterOutlet],
  templateUrl: './app.component.html',
})
export class AppComponent implements AfterViewInit {
  // title = 'Admin Dashboard';  Added for pipeline test
  private readonly toastService = inject(ToastService);
  private readonly toast = viewChild(ToastComponent);

  ngAfterViewInit(): void {
    this.toastService.register(this.toast() as ToastComponent);
  }
}
