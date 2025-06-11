/* eslint-disable no-empty-function */
/* eslint-disable @typescript-eslint/no-empty-function */
/* eslint-disable no-unused-vars */
/* eslint-disable @typescript-eslint/no-unused-vars */
import { CommonModule } from '@angular/common';
import {
  Component,
  input,
  Output,
  EventEmitter,
  ChangeDetectionStrategy,
  signal,
} from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR, ReactiveFormsModule } from '@angular/forms';
import { LucideAngularModule, Check, X } from 'lucide-angular';

@Component({
  selector: 'app-slide-toggle',
  standalone: true,
  imports: [LucideAngularModule, ReactiveFormsModule, CommonModule],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: SlideToggleComponent,
      multi: true,
    },
  ],
  templateUrl: './slide-toggle.component.html',
  styleUrls: ['./slide-toggle.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SlideToggleComponent implements ControlValueAccessor {
  public isOn = signal(false);
  public disabled = signal(false);
  public variant = input<'primary' | 'primary-icon' | 'secondary' | 'secondary-icon'>('primary');
  @Output() toggled = new EventEmitter<boolean>();
  private onChange = (value: boolean) => {};
  private onTouched = () => {};

  protected checkIcon = Check;
  protected crossIcon = X;

  toggle() {
    if (this.disabled()) return;

    this.isOn.update((prev) => !prev);
    this.toggled.emit(this.isOn());
    if (this.onChange) {
      this.onChange(this.isOn());
    }
    if (this.onTouched) {
      this.onTouched();
    }
  }

  writeValue(value: boolean): void {
    this.isOn.set(value);
  }

  registerOnChange(fn: (value: boolean) => void): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  setDisabledState(isDisabled: boolean): void {
    this.disabled.set(isDisabled);
  }

  protected getVariantClasses() {
    const baseClasses = 'rounded-full transition-all duration-300 ease-in-out flex items-center';

    switch (this.variant()) {
      case 'primary':
        return {
          track: `${baseClasses} w-[40px] h-[12px] ${this.isOn() ? 'bg-[#5570F166]' : 'bg-[#5570F11F]'}`,
          thumb: `w-[20px] h-[20px] bg-white rounded-full shadow-md transition-transform duration-300 ${this.isOn() ? 'translate-x-6 bg-[#5570F1]' : 'translate-x-0 bg-[#BBC5CB]'}`,
          showIcon: false,
        };
      case 'primary-icon':
        return {
          track: `${baseClasses} w-[40px] h-[12px] ${this.isOn() ? 'bg-[#5570F166]' : 'bg-[#5570F11F]'}`,
          thumb: `w-[20px] h-[20px] bg-white rounded-full shadow-md flex items-center justify-center transition-transform duration-300 ${this.isOn() ? 'translate-x-6 bg-[#5570F1]' : 'translate-x-0 bg-[#BBC5CB]'}`,
          showIcon: true,
        };
      case 'secondary':
        return {
          track: `${baseClasses} w-[40px] h-[20px] ${this.isOn() ? 'bg-[#5570F166]' : 'bg-[#5570F11F]'}`,
          thumb: `w-[16px] h-[16px] rounded-full transition-transform duration-300 ${this.isOn() ? 'translate-x-[21px] bg-[#5570F1]' : 'translate-x-[3px] bg-[#BBC5CB]'}`,
          showIcon: false,
        };
      case 'secondary-icon':
        return {
          track: `${baseClasses} w-[40px] h-[20px] ${this.isOn() ? 'bg-[#5570F166]' : 'bg-[#5570F11F]'}`,
          thumb: `w-[16px] flex items-center justify-center h-[16px] rounded-full transition-transform duration-300 ${this.isOn() ? 'translate-x-[21px] bg-[#5570F1]' : 'translate-x-[3px] bg-[#BBC5CB]'}`,
          showIcon: true,
        };
      default:
        return {
          track: `${baseClasses} w-[40px] h-[12px] ${this.isOn() ? 'bg-[#5570F166]' : 'bg-[#5570F11F]'}`,
          thumb: `w-[20px] h-[20px] bg-white rounded-full shadow-md flex items-center justify-center transition-transform duration-300 ${this.isOn() ? 'translate-x-6 bg-[#5570F1]' : 'translate-x-0 bg-[#BBC5CB]'}`,
          showIcon: false,
        };
    }
  }

  protected getIcon() {
    return this.isOn() ? this.checkIcon : this.crossIcon;
  }
}
