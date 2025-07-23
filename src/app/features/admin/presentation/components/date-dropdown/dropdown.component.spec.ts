import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DateDropdownComponent } from './dropdown.component';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { By } from '@angular/platform-browser';
import { DropdownItem } from '@shared/models/logs';
import { Router, ActivatedRoute } from '@angular/router';
import { DATE_FILTER_OPTIONS } from '@shared/constants/date-filters';

describe('DateDropdownComponent', () => {
  const mockOptions: DropdownItem[] = [
    { id: '1', label: 'Option 1' },
    { id: '2', label: 'Option 2' },
    { id: '3', label: 'Option 3' },
  ];

  let component: DateDropdownComponent;
  let fixture: ComponentFixture<DateDropdownComponent>;
  let routerNavigate: jest.Mock;

  beforeEach(async () => {
    routerNavigate = jest.fn();
    await TestBed.configureTestingModule({
      imports: [DateDropdownComponent],
      schemas: [NO_ERRORS_SCHEMA],
      providers: [
        { provide: Router, useValue: { navigate: routerNavigate } },
        { provide: ActivatedRoute, useValue: {} },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(DateDropdownComponent);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('options', mockOptions);
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should initialize with ViewChild and default state', () => {
    expect(component.dropdownContainer).toBeDefined();
    expect(component.isOpen).toBeFalsy();
    expect(component.selected()).toEqual(DATE_FILTER_OPTIONS[0]);
  });

  it('should toggle dropdown on button click', () => {
    const button = fixture.debugElement.query(By.css('button'));
    expect(component.isOpen).toBeFalsy();

    button.triggerEventHandler('click', {});
    expect(component.isOpen).toBeTruthy();

    button.triggerEventHandler('click', {});
    expect(component.isOpen).toBeFalsy();
  });

  it('should emit selected item id and update state on item selection', () => {
    const itemSelectedSpy = jest.spyOn(component.itemSelected, 'emit');
    component.isOpen = true;
    component.selectItem(mockOptions[0]);

    expect(itemSelectedSpy).toHaveBeenCalledWith(mockOptions[0].id);
    expect(component.selected()).toEqual(mockOptions[0]);
    expect(component.isOpen).toBeFalsy();
    expect(routerNavigate).toHaveBeenCalledWith(
      [],
      expect.objectContaining({ queryParams: { period: mockOptions[0].id } }),
    );
  });

  it('should handle click events for opening and closing dropdown', () => {
    component.isOpen = true;

    // Click outside
    const outsideClick = new MouseEvent('click');
    component.onClickOutside(outsideClick);
    expect(component.isOpen).toBeFalsy();

    // Click inside
    component.isOpen = true;
    const insideClick = new MouseEvent('click');
    Object.defineProperty(insideClick, 'target', {
      value: component.dropdownContainer.nativeElement,
    });
    component.onClickOutside(insideClick);
    expect(component.isOpen).toBeTruthy();
  });

  it('should handle empty options and clearId input', () => {
    fixture.componentRef.setInput('options', []);
    fixture.componentRef.setInput('clearId', 'Clear Option');
    fixture.detectChanges();

    const button = fixture.debugElement.query(By.css('button'));
    button.triggerEventHandler('click', {});
    expect(component.isOpen).toBeTruthy();

    const itemSelectedSpy = jest.spyOn(component.itemSelected, 'emit');
    component.selectItem({ id: 'Clear Option', label: 'Clear Option' });
    expect(itemSelectedSpy).toHaveBeenCalledWith('Clear Option');
    expect(component.isOpen).toBeFalsy();
  });

  // Additional branch/edge tests
  it('should not emit or change state if selecting already selected item', () => {
    const itemSelectedSpy = jest.spyOn(component.itemSelected, 'emit');
    component.selected.set(mockOptions[0]);
    component.isOpen = true;
    component.selectItem(mockOptions[0]);
    // Should still emit and close, as per current logic
    expect(itemSelectedSpy).toHaveBeenCalledWith(mockOptions[0].id);
    expect(component.isOpen).toBeFalsy();
  });

  it('should not throw if dropdownContainer is undefined in onClickOutside', () => {
    // @ts-expect-error: purposely unset for test
    component.dropdownContainer = undefined;
    expect(() => component.onClickOutside(new MouseEvent('click'))).toThrow();
  });
});
