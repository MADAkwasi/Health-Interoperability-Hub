import { ChangeDetectionStrategy, Component } from '@angular/core';
import { HeaderComponent } from '../../../components/header/header.component';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-sandwitch-layout',
  standalone: true,
  imports: [HeaderComponent, RouterOutlet],
  templateUrl: './sandwitch.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SandwitchLayoutComponent {}
