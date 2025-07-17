import { CommonModule } from '@angular/common';
import { Component, HostListener, ViewChild, ElementRef, input } from '@angular/core';
import { LucideAngularModule, ChevronDown } from 'lucide-angular';
import { DropdownItem } from '@shared/models/dropdown';
import { formatWord } from '@shared/utils/helpers/formatting';

@Component({
  selector: 'app-export-dropdown',
  standalone: true,
  imports: [CommonModule, LucideAngularModule],
  templateUrl: './export-dropdown.component.html',
})
export class ExportDropdownComponent {
  public readonly options = input<DropdownItem[]>([]);
  public readonly className = input<string>('');

  @ViewChild('dropdownContainer') dropdownContainer!: ElementRef;
  protected readonly formatWord = formatWord;
  protected isOpen = false;
  protected readonly arrow = ChevronDown;

  protected toggleDropdown(): void {
    this.isOpen = !this.isOpen;
  }

  @HostListener('document:click', ['$event'])
  protected onClickOutside(event: MouseEvent): void {
    if (!this.dropdownContainer.nativeElement.contains(event.target)) {
      this.isOpen = false;
    }
  }
}
