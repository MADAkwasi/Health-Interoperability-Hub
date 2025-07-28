import { Injectable, Signal, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class TabsService {
  private readonly activeTabIndex = signal<number>(0);

  public setActiveTab(index: number): void {
    this.activeTabIndex.set(index);
  }

  public getActiveTab(): Signal<number> {
    return this.activeTabIndex.asReadonly();
  }
}
