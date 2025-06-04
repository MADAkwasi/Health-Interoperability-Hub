import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Output, input } from '@angular/core';

@Component({
  selector: 'app-radio',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './radio.component.html',
})
export class RadioComponent {
  checked = input(false);
  @Output() toggled = new EventEmitter<boolean>();

  toggle() {
    this.toggled.emit(!this.checked());
  }
}
