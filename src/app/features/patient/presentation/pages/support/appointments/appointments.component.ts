import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { BulletPointComponent } from '@shared/components/bullet-point/bullet-point.component';
import { VideoComponent } from '@shared/components/video/video.component';

@Component({
  selector: 'app-appointments',
  standalone: true,
  imports: [VideoComponent, BulletPointComponent, RouterLink],
  templateUrl: './appointments.component.html',
})
export class AppointmentsComponent {}
