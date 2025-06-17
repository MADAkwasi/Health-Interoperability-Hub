import { CommonModule } from '@angular/common';
import { Component, input, Output, EventEmitter } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-input',
  imports: [ReactiveFormsModule, CommonModule],
  standalone: true,
  templateUrl: './input.component.html',
})
export class InputComponent {
  id = input.required<string>();
  label = input<string>();
  type = input<string>('text');
  className = input<string>('');
  placeholder = input<string>('');
  hasIcon = input<boolean>(false);
  iconPosition = input<'left' | 'right'>('left');
  control = input<FormControl>(new FormControl());
  errorMessage = input<string>('');
  required = input<boolean>(false);
  isDisabled = input<boolean>(false);

  @Output() inputBlur = new EventEmitter<FocusEvent>();
}
