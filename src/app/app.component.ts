import {
  AfterViewInit,
  ChangeDetectionStrategy,
  Component,
  inject,
  OnInit,
  viewChild,
} from '@angular/core';
import { ToastService } from '@core/services/toast/toast.service';
import { ToastComponent } from '@shared/components/toast/toast.component';
import { RouterOutlet } from '@angular/router';
import { Store } from '@ngrx/store';
import { loadUserProfile } from '@core/store';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, ToastComponent],
  templateUrl: './app.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AppComponent implements OnInit, AfterViewInit {
  private readonly store = inject(Store);
  private readonly toastService = inject(ToastService);
  private readonly toast = viewChild(ToastComponent);

  ngOnInit(): void {
    this.store.dispatch(loadUserProfile());
  }

  ngAfterViewInit(): void {
    this.toastService.register(this.toast() as ToastComponent);
  }
}
