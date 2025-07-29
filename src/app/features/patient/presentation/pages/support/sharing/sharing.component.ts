import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { BulletPointComponent } from '@shared/components/bullet-point/bullet-point.component';
import { VideoComponent } from '@shared/components/video/video.component';

@Component({
  selector: 'app-sharing',
  standalone: true,
  imports: [VideoComponent, BulletPointComponent, RouterLink],
  templateUrl: './sharing.component.html',
})
export class SharingComponent {}
