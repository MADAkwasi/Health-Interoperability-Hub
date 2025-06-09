import { CommonModule } from '@angular/common';
import {
  AfterViewInit,
  ChangeDetectionStrategy,
  Component,
  computed,
  contentChildren,
  OnInit,
  signal,
  viewChild,
  ViewContainerRef,
} from '@angular/core';
import { TabComponent } from '../tab/tab.component';

@Component({
  selector: 'app-tabs',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './tabs.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TabsComponent implements OnInit, AfterViewInit {
  public readonly tabsComponents = contentChildren(TabComponent);
  protected readonly contentContainer = viewChild('tabContent', { read: ViewContainerRef });

  protected readonly activeIndex = signal(0);
  protected readonly tabs = signal<TabComponent[]>([]);
  protected readonly activeTab = computed(() => this.tabs().at(this.activeIndex()));

  ngOnInit(): void {
    const activeIndex = sessionStorage.getItem('activeTabIndex');

    if (activeIndex) {
      const index = parseInt(activeIndex, 10);
      if (!isNaN(index) && index >= 0) {
        this.activeIndex.set(index);
      }
    }
  }

  ngAfterViewInit(): void {
    this.tabs.set([...this.tabsComponents()]);
    if (this.activeIndex() >= this.tabs().length) this.activeIndex.set(0);

    this.renderActiveTab();
  }

  protected selectTab(index: number) {
    this.activeIndex.set(index);
    sessionStorage.setItem('activeTabIndex', index.toString());
    this.renderActiveTab();
  }

  protected renderActiveTab() {
    const currentTab = this.activeTab();
    if (!currentTab) return;

    const container = this.contentContainer();
    container?.clear();
    container?.createComponent(currentTab.content());
  }

  protected getCombinedClass(index: number) {
    const length = this.tabs().length;

    const tabWidth = {
      'w-1/2': length === 2,
      'w-1/3': length === 3,
      'w-1/4': length === 4,
      'w-1/5': length === 5,
      'w-auto px-2': length === 1 || length > 5,
    };

    return {
      ...tabWidth,
      ...(this.activeIndex() === index ? { 'bg-active-tab-bg text-active-tab-text': true } : {}),
    };
  }
}
