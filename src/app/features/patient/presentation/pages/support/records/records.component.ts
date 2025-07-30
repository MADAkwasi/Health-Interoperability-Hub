import { Component } from '@angular/core';
import { BackHomeComponent } from '../../../components/back-home/back-home.component';
import { BulletPointComponent } from '@shared/components/bullet-point/bullet-point.component';
import { VideoComponent } from '@shared/components/video/video.component';

@Component({
  selector: 'app-records',
  standalone: true,
  imports: [VideoComponent, BulletPointComponent, BackHomeComponent],
  templateUrl: './records.component.html',
})
export class RecordsComponent {}
