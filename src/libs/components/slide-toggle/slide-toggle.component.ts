import { Component, input, Output, EventEmitter } from '@angular/core';
import { LucideAngularModule, Check, X } from 'lucide-angular';

@Component({
  selector: 'app-slide-toggle',
  templateUrl: './slide-toggle.component.html',
  imports: [LucideAngularModule],
  standalone: true,
  styleUrls: ['./slide-toggle.component.css'],
})
export class SlideToggleComponent {
  public isOn = input<boolean>(false);
  public variant = input<'primary' | 'primary-icon' | 'secondary' | 'secondary-icon'>('primary');
  @Output() toggled = new EventEmitter<boolean>();
  protected checkIcon = Check;
  protected crossIcon = X;

  public toggle() {
    this.toggled.emit(!this.isOn());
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
