import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Output, input } from '@angular/core';

@Component({
  selector: 'app-custom-checkbox',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './custom-checkbox.component.html',
})
export class CheckboxComponent {
  checked = input(false);
  @Output() toggled = new EventEmitter<boolean>();

  toggle() {
    this.toggled.emit(!this.checked());
  }
}
