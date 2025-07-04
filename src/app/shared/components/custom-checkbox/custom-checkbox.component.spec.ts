import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CheckboxComponent } from './custom-checkbox.component';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { By } from '@angular/platform-browser';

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

  describe('Toggle functionality', () => {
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

    it('should update aria-checked attribute when toggled', () => {
      const formControl = new FormControl(false);
      Object.defineProperty(component, 'control', {
        get: () => () => formControl,
      });
      fixture.detectChanges();

      const checkboxElement = fixture.debugElement.query(By.css('[role="checkbox"]'));
      expect(checkboxElement.nativeElement.getAttribute('aria-checked')).toBe('false');

      component.toggle();
      fixture.detectChanges();
      expect(checkboxElement.nativeElement.getAttribute('aria-checked')).toBe('true');
    });
  });

  describe('Form Control Integration', () => {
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

      const onChangeSpy = jest.spyOn(component as unknown as { onChange: () => void }, 'onChange');
      const onTouchedSpy = jest.spyOn(
        component as unknown as { onTouched: () => void },
        'onTouched',
      );

      component.toggle();

      expect(onChangeSpy).toHaveBeenCalledWith(true);
      expect(onTouchedSpy).toHaveBeenCalled();
    });
  });

  describe('Accessibility', () => {
    it('should have correct ARIA attributes', () => {
      const checkboxElement = fixture.debugElement.query(By.css('[role="checkbox"]'));
      expect(checkboxElement.nativeElement.getAttribute('role')).toBe('checkbox');
      expect(checkboxElement.nativeElement.getAttribute('tabindex')).toBe('0');
    });

    it('should handle keyboard interaction', () => {
      const formControl = new FormControl(false);
      Object.defineProperty(component, 'control', {
        get: () => () => formControl,
      });

      const checkboxElement = fixture.debugElement.query(By.css('[role="checkbox"]'));
      checkboxElement.triggerEventHandler('keydown.enter', new KeyboardEvent('keydown'));
      fixture.detectChanges();

      expect(formControl.value).toBeTruthy();
    });
  });

  describe('Edge Cases', () => {
    it('should handle null form control gracefully', () => {
      Object.defineProperty(component, 'control', {
        get: () => () => null,
      });

      expect(() => {
        component.toggle();
        component.writeValue(true);
        component.setDisabledState(true);
      }).not.toThrow();
    });

    it('should handle undefined form control value', () => {
      const formControl = new FormControl(undefined);
      Object.defineProperty(component, 'control', {
        get: () => () => formControl,
      });

      component.writeValue(true);
      expect(formControl.value).toBeTruthy();
    });

    it('should maintain state when writeValue is called with same value', () => {
      const formControl = new FormControl(true);
      Object.defineProperty(component, 'control', {
        get: () => () => formControl,
      });

      component.writeValue(true);
      expect(formControl.value).toBeTruthy();
    });
  });

  describe('Visual States', () => {
    it('should apply correct classes when checked', () => {
      const formControl = new FormControl(true);
      Object.defineProperty(component, 'control', {
        get: () => () => formControl,
      });
      fixture.detectChanges();

      const innerDiv = fixture.debugElement.query(By.css('.bg-tab-secondary-active-typo'));
      expect(innerDiv).toBeTruthy();
    });

    it('should apply correct classes when unchecked', () => {
      const formControl = new FormControl(false);
      Object.defineProperty(component, 'control', {
        get: () => () => formControl,
      });
      fixture.detectChanges();

      const innerDiv = fixture.debugElement.query(By.css('.bg-transparent'));
      expect(innerDiv).toBeTruthy();
    });
    it('should register custom onChange and onTouched handlers', () => {
      const onChangeFn = jest.fn();
      const onTouchedFn = jest.fn();
      const formControl = new FormControl(false);
      Object.defineProperty(component, 'control', {
        get: () => () => formControl,
      });
      component.registerOnChange(onChangeFn);
      component.registerOnTouched(onTouchedFn);

      component.toggle();

      expect(onChangeFn).toHaveBeenCalledWith(true);
      expect(onTouchedFn).toHaveBeenCalled();
    });

    it('should show checkmark icon when checked', () => {
      const formControl = new FormControl(true);
      Object.defineProperty(component, 'control', {
        get: () => () => formControl,
      });
      fixture.detectChanges();

      const checkmarkIcon = fixture.debugElement.query(By.css('svg'));
      expect(checkmarkIcon).toBeTruthy();
    });
  });
});
