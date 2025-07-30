import { Component } from '@angular/core';
import { BackHomeComponent } from '../../../components/back-home/back-home.component';
import { BulletPointComponent } from '@shared/components/bullet-point/bullet-point.component';
import { VideoComponent } from '@shared/components/video/video.component';

@Component({
  selector: 'app-chat',
  standalone: true,
  imports: [VideoComponent, BulletPointComponent, BackHomeComponent],
  templateUrl: './chat.component.html',
})
export class ChatComponent {}
