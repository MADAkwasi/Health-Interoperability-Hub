import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CheckboxComponent } from './custom-checkbox.component';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

describe('CheckboxComponent', () => {
  let component: CheckboxComponent;
  let fixture: ComponentFixture<CheckboxComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CheckboxComponent, CommonModule, ReactiveFormsModule],
    }).compileComponents();

    fixture = TestBed.createComponent(CheckboxComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should initialize with default values', () => {
    expect(component.control()).toBeNull();
    expect(component.disabled()).toBeFalsy();
  });

  it('should toggle value when clicked', () => {
    const formControl = new FormControl(false);
    Object.defineProperty(component, 'control', {
      get: () => () => formControl,
    });

    component.toggle();
    expect(formControl.value).toBeTruthy();

    component.toggle();
    expect(formControl.value).toBeFalsy();
  });

  it('should not toggle when disabled', () => {
    const formControl = new FormControl(false);
    Object.defineProperty(component, 'control', {
      get: () => () => formControl,
    });

    component.setDisabledState(true);
    component.toggle();
    expect(formControl.value).toBeFalsy();
  });

  it('should write value to form control', () => {
    const formControl = new FormControl(false);
    Object.defineProperty(component, 'control', {
      get: () => () => formControl,
    });

    component.writeValue(true);
    expect(formControl.value).toBeTruthy();

    component.writeValue(false);
    expect(formControl.value).toBeFalsy();
  });

  it('should handle disabled state correctly', () => {
    const formControl = new FormControl(false);
    Object.defineProperty(component, 'control', {
      get: () => () => formControl,
    });

    component.setDisabledState(true);
    expect(component.disabled()).toBeTruthy();
    expect(formControl.disabled).toBeTruthy();

    component.setDisabledState(false);
    expect(component.disabled()).toBeFalsy();
    expect(formControl.disabled).toBeFalsy();
  });

  it('should call onChange and onTouched when toggled', () => {
    const formControl = new FormControl(false);
    Object.defineProperty(component, 'control', {
      get: () => () => formControl,
    });

    const onChangeSpy = jest.spyOn(component as unknown as { _onChange: () => void }, '_onChange');
    const onTouchedSpy = jest.spyOn(
      component as unknown as { _onTouched: () => void },
      '_onTouched',
    );

    component.toggle();

    expect(onChangeSpy).toHaveBeenCalledWith(true);
    expect(onTouchedSpy).toHaveBeenCalled();
  });

  it('should handle null form control gracefully', () => {
    Object.defineProperty(component, 'control', {
      get: () => () => null,
    });
    component.toggle();
    component.writeValue(true);
    component.setDisabledState(true);
  });
});
