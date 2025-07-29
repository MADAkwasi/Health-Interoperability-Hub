import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { BulletPointComponent } from '@shared/components/bullet-point/bullet-point.component';
import { VideoComponent } from '@shared/components/video/video.component';

@Component({
  selector: 'app-records',
  standalone: true,
  imports: [VideoComponent, BulletPointComponent, RouterLink],
  templateUrl: './records.component.html',
})
export class RecordsComponent {}
