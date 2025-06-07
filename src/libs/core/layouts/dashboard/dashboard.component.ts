import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import {
  Bell,
  CircleUserRound,
  ClipboardCheck,
  Home,
  LucideAngularModule,
  ReceiptText,
  Settings,
  Users,
} from 'lucide-angular';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [LucideAngularModule, RouterModule],
  templateUrl: './dashboard.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DashboardComponent {
  protected readonly icons = {
    Bell,
    CircleUserRound,
    Home,
    Users,
    ClipboardCheck,
    Settings,
    ReceiptText,
  };
}
