import { ChangeDetectionStrategy, Component } from '@angular/core';
import { Bell, CircleUserRound, LucideAngularModule } from 'lucide-angular';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [LucideAngularModule],
  templateUrl: './header.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HeaderComponent {
  protected readonly icons = { CircleUserRound, Bell };
}
