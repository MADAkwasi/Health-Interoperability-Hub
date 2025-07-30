import { Component } from '@angular/core';
import { BulletPointComponent } from '@shared/components/bullet-point/bullet-point.component';
import { VideoComponent } from '@shared/components/video/video.component';
import { BackHomeComponent } from '../../../components/back-home/back-home.component';

@Component({
  selector: 'app-sharing',
  standalone: true,
  imports: [VideoComponent, BulletPointComponent, BackHomeComponent],
  templateUrl: './sharing.component.html',
})
export class SharingComponent {}
