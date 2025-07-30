import { Component } from '@angular/core';
import { BulletPointComponent } from '@shared/components/bullet-point/bullet-point.component';
import { VideoComponent } from '@shared/components/video/video.component';
import { BackHomeComponent } from '../../../components/back-home/back-home.component';

@Component({
  selector: 'app-appointments',
  standalone: true,
  imports: [VideoComponent, BulletPointComponent, BackHomeComponent],
  templateUrl: './appointments.component.html',
})
export class AppointmentsComponent {}
