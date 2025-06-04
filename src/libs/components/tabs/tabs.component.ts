import { CommonModule } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  computed,
  contentChildren,
  signal,
} from '@angular/core';
import { TabComponent } from '../tab/tab.component';

@Component({
  selector: 'app-tabs',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './tabs.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TabsComponent {
  public readonly tabs = contentChildren(TabComponent);
  protected readonly activeTabIndex = signal(0);
  protected readonly activeTab = computed(() => this.tabs().at(this.activeTabIndex()));

  protected getCombinedClass(index: number) {
    const length = this.tabs().length;
    const tabWidth = {
      'w-1/2': length === 2,
      'w-1/3': length === 3,
      'w-1/4': length === 4,
      'w-1/5': length === 5,
      'w-auto px-2': length > 5,
    };

    return {
      ...tabWidth,
      ...(this.activeTabIndex() === index ? { 'bg-active-tab-bg text-active-tab-text': true } : {}),
    };
  }
}
