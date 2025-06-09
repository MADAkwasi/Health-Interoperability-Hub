import { Component, Type } from '@angular/core';
import { render, screen, fireEvent } from '@testing-library/angular';
import { TabsComponent } from './tabs.component';
import { TabComponent } from '../tab/tab.component';
import { ComponentFixture, TestBed } from '@angular/core/testing';

@Component({
  standalone: true,
  selector: 'app-dummy-a',
  template: '<p>Component A</p>',
})
class DummyAComponent {}

@Component({
  standalone: true,
  selector: 'app-dummy-b',
  template: '<p>Component B</p>',
})
class DummyBComponent {}

describe('TabsComponent (via render)', () => {
  it('should render tab titles', async () => {
    await render(
      `<app-tabs>
        <app-tab title="Tab A" [content]="a" />
        <app-tab title="Tab B" [content]="b" />
      </app-tabs>`,
      {
        imports: [TabsComponent, TabComponent, DummyAComponent, DummyBComponent],
        componentProperties: {
          a: DummyAComponent as Type<unknown>,
          b: DummyBComponent as Type<unknown>,
        },
      },
    );

    expect(screen.getByText('Tab A')).toBeInTheDocument();
    expect(screen.getByText('Tab B')).toBeInTheDocument();
  });

  it('should render the content of the active tab', async () => {
    await render(
      `<app-tabs>
        <app-tab title="Tab A" [content]="a" />
        <app-tab title="Tab B" [content]="b" />
      </app-tabs>`,
      {
        imports: [TabsComponent, TabComponent, DummyAComponent, DummyBComponent],
        componentProperties: {
          a: DummyAComponent as Type<unknown>,
          b: DummyBComponent as Type<unknown>,
        },
      },
    );

    expect(screen.getByText('Component A')).toBeInTheDocument();
    expect(screen.queryByText('Component B')).not.toBeInTheDocument();
  });

  it('should switch tabs and render the new content', async () => {
    const { fixture } = await render(
      `<app-tabs>
        <app-tab title="Tab A" [content]="a" />
        <app-tab title="Tab B" [content]="b" />
      </app-tabs>`,
      {
        imports: [TabsComponent, TabComponent, DummyAComponent, DummyBComponent],
        componentProperties: {
          a: DummyAComponent as Type<unknown>,
          b: DummyBComponent as Type<unknown>,
        },
      },
    );

    const tabBButton = screen.getByRole('button', { name: 'Tab B' });
    fireEvent.click(tabBButton);
    fixture.detectChanges();

    expect(screen.queryByText('Component A')).not.toBeInTheDocument();
    expect(screen.getByText('Component B')).toBeInTheDocument();
  });
});

describe('TabsComponent (unit - getCombinedClass)', () => {
  let component: TabsComponent;
  let fixture: ComponentFixture<TabsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TabsComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(TabsComponent);
    component = fixture.componentInstance;

    component['tabs'].set(Array(3).fill({}));
    component['activeIndex'].set(1);
  });

  it('should call getCombinedClass without error', () => {
    const result = component['getCombinedClass'](0);
    expect(result).toBeDefined();
  });

  it('should include active classes when index is active', () => {
    component['tabs'].set(Array(2).fill({}));
    component['activeIndex'].set(1);
    const result = component['getCombinedClass'](1);
    expect(result['bg-active-tab-bg text-active-tab-text']).toBe(true);
  });

  it('should apply "w-auto px-2" when there are more than 5 tabs', () => {
    component['tabs'].set(Array(6).fill({}));
    const result = component['getCombinedClass'](0);
    expect(result['w-auto px-2']).toBe(true);
  });

  it('should apply "w-1/4" when there are 4 tabs', () => {
    component['tabs'].set(Array(4).fill({}));
    const result = component['getCombinedClass'](0);
    expect(result['w-1/4']).toBe(true);
  });

  it('should apply "w-1/5" when there are 5 tabs', () => {
    component['tabs'].set(Array(5).fill({}));
    const result = component['getCombinedClass'](0);
    expect(result['w-1/5']).toBe(true);
  });

  it('should not include active classes when index is not active', () => {
    component['tabs'].set(Array(3).fill({}));
    component['activeIndex'].set(2);
    const result = component['getCombinedClass'](0);
    expect(result['bg-active-tab-bg text-active-tab-text']).toBeFalsy();
  });
});

describe('TabsComponent (edge cases)', () => {
  let component: TabsComponent;
  let fixture: ComponentFixture<TabsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TabsComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(TabsComponent);
    component = fixture.componentInstance;
  });

  it('should handle empty tabs gracefully', () => {
    component['tabs'].set([]);
    component['activeIndex'].set(0);

    const classes = component['getCombinedClass'](0);

    expect(classes).toEqual({
      'w-1/2': false,
      'w-1/3': false,
      'w-1/4': false,
      'w-1/5': false,
      'w-auto px-2': false,
      'bg-active-tab-bg text-active-tab-text': true,
    });

    expect(() => component['renderActiveTab']()).not.toThrow();
  });

  it('should handle single tab correctly', () => {
    component['tabs'].set([{} as TabComponent]);
    const classes = component['getCombinedClass'](0);
    expect(classes['w-auto px-2']).toBe(true);
  });
});

describe('TabsComponent (ngOnInit)', () => {
  let component: TabsComponent;
  let fixture: ComponentFixture<TabsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TabsComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(TabsComponent);
    component = fixture.componentInstance;
  });

  afterEach(() => {
    sessionStorage.clear();
  });

  it('should initialize with activeIndex 0 when no value in sessionStorage', () => {
    sessionStorage.removeItem('activeTabIndex');

    component.ngOnInit();

    expect(component['activeIndex']()).toBe(0);
  });

  it('should set activeIndex from sessionStorage when available', () => {
    sessionStorage.setItem('activeTabIndex', '2');

    component.ngOnInit();

    expect(component['activeIndex']()).toBe(2);
  });

  it('should handle invalid sessionStorage value by defaulting to 0', () => {
    sessionStorage.setItem('activeTabIndex', 'invalid');

    component.ngOnInit();

    expect(component['activeIndex']()).toBe(0);
  });

  it('should handle negative sessionStorage value by defaulting to 0', () => {
    sessionStorage.setItem('activeTabIndex', '-1');

    component.ngOnInit();

    expect(component['activeIndex']()).toBe(0);
  });

  it('should handle out-of-bounds sessionStorage value by defaulting to 0', () => {
    sessionStorage.setItem('activeTabIndex', '10');

    component.ngOnInit();
    component.ngAfterViewInit();

    expect(component['activeIndex']()).toBe(0);
  });
});
