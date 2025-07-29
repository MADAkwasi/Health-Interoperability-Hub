import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { BulletPointComponent } from '@shared/components/bullet-point/bullet-point.component';
import { VideoComponent } from '@shared/components/video/video.component';

@Component({
  selector: 'app-chat',
  standalone: true,
  imports: [VideoComponent, BulletPointComponent, RouterLink],
  templateUrl: './chat.component.html',
})
export class ChatComponent {}
