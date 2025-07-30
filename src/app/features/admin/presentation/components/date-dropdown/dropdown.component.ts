import { CommonModule } from '@angular/common';
import {
  Component,
  output,
  HostListener,
  ViewChild,
  ElementRef,
  input,
  signal,
  inject,
} from '@angular/core';
import { LucideAngularModule, ChevronDown } from 'lucide-angular';

import { formatWord } from '@shared/utils/helpers/formatting';
import { DATE_FILTER_OPTIONS } from '@shared/constants/date-filters';
import { ActivatedRoute, Router } from '@angular/router';
import { DropdownItem } from '@shared/models/logs';

@Component({
  selector: 'app-date-dropdown',
  standalone: true,
  imports: [CommonModule, LucideAngularModule],
  templateUrl: './dropdown.component.html',
})
export class DateDropdownComponent {
  public readonly options = input<DropdownItem[]>(DATE_FILTER_OPTIONS);
  public readonly className = input<string>('');
  public readonly clearId = input<string>('');
  public readonly itemSelected = output<string>();
  public readonly selected = signal<DropdownItem>(DATE_FILTER_OPTIONS[0]);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);

  @ViewChild('dropdownContainer') dropdownContainer!: ElementRef;
  protected readonly formatWord = formatWord;
  public isOpen = false;
  protected readonly arrow = ChevronDown;

  protected toggleDropdown(): void {
    this.isOpen = !this.isOpen;
  }

  public selectItem(item: DropdownItem): void {
    this.itemSelected.emit(item.id);
    this.selected.set(item);
    this.isOpen = false;
    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: { period: item.id },
      queryParamsHandling: 'merge',
    });
  }

  @HostListener('document:click', ['$event'])
  public onClickOutside(event: MouseEvent): void {
    if (!this.dropdownContainer.nativeElement.contains(event.target)) {
      this.isOpen = false;
    }
  }
}
