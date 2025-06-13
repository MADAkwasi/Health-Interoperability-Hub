import { ChangeDetectionStrategy, Component } from '@angular/core';
import { HeaderComponent } from '../../../components/header/header.component';
import { RouterOutlet } from '@angular/router';
import { FooterComponent } from '../../../components/footer/footer.component';

@Component({
  selector: 'app-sandwitch-layout',
  standalone: true,
  imports: [HeaderComponent, RouterOutlet, FooterComponent],
  templateUrl: './sandwitch.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SandwitchLayoutComponent {}
