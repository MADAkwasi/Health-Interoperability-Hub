import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-back-home',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './back-home.component.html',
})
export class BackHomeComponent {
  public readonly routeTo = input('/patient');
}
