import { ChangeDetectionStrategy, Component } from '@angular/core';
import { HeaderComponent } from '../../../components/header/header.component';

@Component({
  selector: 'app-sandwitch-layout',
  standalone: true,
  imports: [HeaderComponent],
  templateUrl: './sandwitch.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SandwitchLayoutComponent {}
