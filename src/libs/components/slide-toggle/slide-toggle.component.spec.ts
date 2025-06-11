/* eslint-disable @typescript-eslint/no-explicit-any */
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SlideToggleComponent } from './slide-toggle.component';
import { LucideAngularModule } from 'lucide-angular';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

describe('SlideToggleComponent', () => {
  let component: SlideToggleComponent;
  let fixture: ComponentFixture<SlideToggleComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [
        LucideAngularModule,
        ReactiveFormsModule,
        FormsModule,
        CommonModule,
        SlideToggleComponent,
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(SlideToggleComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  describe('Initialization', () => {
    it('should initialize with default values', () => {
      expect(component.isOn()).toBe(false);
      expect(component.disabled()).toBe(false);
      expect(component.variant()).toBe('primary');
    });
  });

  describe('Toggle functionality', () => {
    it('should toggle isOn state when clicked', () => {
      expect(component.isOn()).toBe(false);
      component.toggle();
      expect(component.isOn()).toBe(true);
      component.toggle();
      expect(component.isOn()).toBe(false);
    });

    it('should emit toggled event with current state', () => {
      jest.spyOn(component.toggled, 'emit');
      component.toggle();
      expect(component.toggled.emit).toHaveBeenCalledWith(true);
      component.toggle();
      expect(component.toggled.emit).toHaveBeenCalledWith(false);
    });

    it('should not toggle when disabled', () => {
      component.disabled.set(true);
      component.toggle();
      expect(component.isOn()).toBe(false);
    });
  });

  describe('ControlValueAccessor implementation', () => {
    it('should write value', () => {
      component.writeValue(true);
      expect(component.isOn()).toBe(true);
      component.writeValue(false);
      expect(component.isOn()).toBe(false);
    });

    it('should register onChange function', () => {
      const mockFn = jest.fn();
      component.registerOnChange(mockFn);
      component.toggle();
      expect(mockFn).toHaveBeenCalledWith(true);
    });

    it('should register onTouched function', () => {
      const mockFn = jest.fn();
      component.registerOnTouched(mockFn);
      component.toggle();
      expect(mockFn).toHaveBeenCalled();
    });

    it('should set disabled state', () => {
      component.setDisabledState(true);
      expect(component.disabled()).toBe(true);
      component.setDisabledState(false);
      expect(component.disabled()).toBe(false);
    });
  });

  describe('Variant classes', () => {
    it('should return correct classes for primary variant', () => {
      fixture.componentRef.setInput('variant', 'primary');
      const classes = component['getVariantClasses']();
      expect(classes.track).toContain('w-[40px] h-[12px]');
      expect(classes.thumb).toContain('w-[20px] h-[20px]');
      expect(classes.showIcon).toBe(false);
    });

    it('should return correct classes for primary-icon variant', () => {
      fixture.componentRef.setInput('variant', 'primary-icon');
      const classes = component['getVariantClasses']();
      expect(classes.track).toContain('w-[40px] h-[12px]');
      expect(classes.thumb).toContain('flex items-center justify-center');
      expect(classes.showIcon).toBe(true);
    });

    it('should return correct classes for secondary variant', () => {
      fixture.componentRef.setInput('variant', 'secondary');
      const classes = component['getVariantClasses']();
      expect(classes.track).toContain('w-[40px] h-[20px]');
      expect(classes.thumb).toContain('w-[16px] h-[16px]');
      expect(classes.showIcon).toBe(false);
    });

    it('should return correct classes for secondary-icon variant', () => {
      fixture.componentRef.setInput('variant', 'secondary-icon');
      const classes = component['getVariantClasses']();
      expect(classes.track).toContain('w-[40px] h-[20px]');
      expect(classes.thumb).toContain('flex items-center justify-center');
      expect(classes.showIcon).toBe(true);
    });

    it('should return default classes for unknown variant', () => {
      fixture.componentRef.setInput('variant', 'unknown');
      const classes = component['getVariantClasses']();
      expect(classes.track).toContain('w-[40px] h-[12px]');
      expect(classes.thumb).toContain('w-[20px] h-[20px]');
    });

    it('should update classes based on isOn state', () => {
      fixture.componentRef.setInput('variant', 'primary');
      let classes = component['getVariantClasses']();
      expect(classes.thumb).toContain('translate-x-0');

      component.isOn.set(true);
      classes = component['getVariantClasses']();
      expect(classes.thumb).toContain('translate-x-6');
    });

    it.each(['primary', 'primary-icon', 'secondary', 'secondary-icon'])(
      'should return correct variant classes for %s',
      (variant) => {
        fixture.componentRef.setInput('variant', variant);
        const result = component['getVariantClasses']();
        expect(result.track).toBeTruthy();
        expect(result.thumb).toBeTruthy();
      },
    );

    it.each(['primary', 'primary-icon', 'secondary', 'secondary-icon', 'unknown'])(
      'getVariantClasses should handle %s variant',
      (variant) => {
        fixture.componentRef.setInput('variant', variant);
        const result = component['getVariantClasses']();
        expect(result.track).toBeDefined();
        expect(result.thumb).toBeDefined();
      },
    );

    it('should NOT toggle when disabled is true', () => {
      component.setDisabledState(true);
      component.isOn.set(false);
      component.toggle();
      expect(component.isOn()).toBe(false);
    });

    it('should return default variant classes for unknown variant', () => {
      fixture.componentRef.setInput('variant', 'random');
      const result = component['getVariantClasses']();
      expect(result.showIcon).toBe(false);
    });

    it('should update isOn via writeValue()', () => {
      component.writeValue(true);
      expect(component.isOn()).toBe(true);
    });

    it('should update disabled via setDisabledState()', () => {
      component.setDisabledState(true);
      expect(component.disabled()).toBe(true);
    });

    it('should write value to isOn', () => {
      component.writeValue(true);
      expect(component.isOn()).toBe(true);

      component.writeValue(false);
      expect(component.isOn()).toBe(false);
    });

    it('should register onChange callback and trigger it on toggle', () => {
      const spy = jest.fn();
      component.registerOnChange(spy);
      component.setDisabledState(false);
      component.isOn.set(false);
      component.toggle();
      expect(spy).toHaveBeenCalledWith(true);
    });

    it('should register onTouched callback and trigger it on toggle', () => {
      const spy = jest.fn();
      component.registerOnTouched(spy);
      component.setDisabledState(false);
      component.isOn.set(false);
      component.toggle();
      expect(spy).toHaveBeenCalled();
    });

    it('should disable and enable the toggle', () => {
      component.setDisabledState(true);
      expect(component.disabled()).toBe(true);

      component.setDisabledState(false);
      expect(component.disabled()).toBe(false);
    });
  });

  describe('Icon handling', () => {
    it('should return check icon when isOn is true', () => {
      component.isOn.set(true);
      expect(component['getIcon']()).toBe(component['checkIcon']);
    });

    it('should return cross icon when isOn is false', () => {
      component.isOn.set(false);
      expect(component['getIcon']()).toBe(component['crossIcon']);
    });

    it('should not call onChange or onTouched when disabled', () => {
      const onChangeSpy = jest.fn();
      const onTouchedSpy = jest.fn();
      component.registerOnChange(onChangeSpy);
      component.registerOnTouched(onTouchedSpy);

      component.disabled.set(true);
      component.toggle();

      expect(onChangeSpy).not.toHaveBeenCalled();
      expect(onTouchedSpy).not.toHaveBeenCalled();
    });

    it('should maintain state when writeValue is called with same value', () => {
      component.isOn.set(true);
      component.writeValue(true);
      expect(component.isOn()).toBe(true);

      component.isOn.set(false);
      component.writeValue(false);
      expect(component.isOn()).toBe(false);
    });

    it('should handle null or undefined values in writeValue', () => {
      component.writeValue(null as any);
      expect(component.isOn()).toBeFalsy();

      component.writeValue(undefined as any);
      expect(component.isOn()).toBeFalsy();
    });

    it('should handle default case in getVariantClasses when variant is invalid', () => {
      fixture.componentRef.setInput('variant', 'invalid-variant' as any);
      const classes = component['getVariantClasses']();

      expect(classes.track).toContain('w-[40px] h-[12px]');
      expect(classes.thumb).toContain('w-[20px] h-[20px]');
      expect(classes.showIcon).toBe(false);
    });

    it('should handle empty functions in registerOnChange and registerOnTouched', () => {
      component.isOn.set(false);

      component.registerOnChange(null as any);
      component.registerOnTouched(null as any);

      expect(() => component.toggle()).not.toThrow();
      expect(component.isOn()).toBe(true);

      component.toggle();
      expect(component.isOn()).toBe(false);

      const emitSpy = jest.spyOn(component.toggled, 'emit');
      component.toggle();
      expect(emitSpy).toHaveBeenCalledWith(true);
    });

    it('should work with only onChange callback provided', () => {
      const onChangeSpy = jest.fn();
      component.registerOnChange(onChangeSpy);
      component.registerOnTouched(null as any);

      component.toggle();
      expect(onChangeSpy).toHaveBeenCalledWith(true);
      expect(component.isOn()).toBe(true);
    });

    it('should work with only onTouched callback provided', () => {
      const onTouchedSpy = jest.fn();
      component.registerOnChange(null as any);
      component.registerOnTouched(onTouchedSpy);

      component.toggle();
      expect(onTouchedSpy).toHaveBeenCalled();
      expect(component.isOn()).toBe(true);
    });

    it('should handle callbacks being set to null after initialization', () => {
      const onChangeSpy = jest.fn();
      const onTouchedSpy = jest.fn();

      component.registerOnChange(onChangeSpy);
      component.registerOnTouched(onTouchedSpy);

      component['onChange'] = null as any;
      component['onTouched'] = null as any;

      expect(() => component.toggle()).not.toThrow();
      expect(component.isOn()).toBe(true);
    });

    it('should handle rapid consecutive toggles', () => {
      const onChangeSpy = jest.fn();
      component.registerOnChange(onChangeSpy);

      component.toggle();
      component.toggle();
      component.toggle();

      expect(onChangeSpy).toHaveBeenCalledTimes(3);
      expect(onChangeSpy).toHaveBeenNthCalledWith(1, true);
      expect(onChangeSpy).toHaveBeenNthCalledWith(2, false);
      expect(onChangeSpy).toHaveBeenNthCalledWith(3, true);
      expect(component.isOn()).toBe(true);
    });

    it('should not emit event when disabled', () => {
      const emitSpy = jest.spyOn(component.toggled, 'emit');
      component.disabled.set(true);

      component.toggle();
      expect(emitSpy).not.toHaveBeenCalled();
    });

    it('should not hold references to callbacks after replacement', () => {
      const firstCallback = jest.fn();
      const secondCallback = jest.fn();

      component.registerOnChange(firstCallback);
      component.registerOnChange(secondCallback);

      component.toggle();
      expect(firstCallback).not.toHaveBeenCalled();
      expect(secondCallback).toHaveBeenCalled();
    });

    it('should work when callbacks trigger change detection', () => {
      const onChangeSpy = jest.fn().mockImplementation(() => {
        component.disabled.set(!component.disabled());
      });

      component.registerOnChange(onChangeSpy);
      component.toggle();

      expect(onChangeSpy).toHaveBeenCalled();
      expect(component.disabled()).toBe(true);
    });

    it.each([
      ['primary', false],
      ['primary-icon', true],
      ['secondary', false],
      ['secondary-icon', true],
    ])('should return correct variant classes for %s', (variant, showIcon) => {
      fixture.componentRef.setInput('variant', variant);
      const result = component['getVariantClasses']();
      expect(result.track).toBeDefined();
      expect(result.thumb).toBeDefined();
      expect(result.showIcon).toBe(showIcon);
    });

    it('should return default variant classes for unknown variant', () => {
      fixture.componentRef.setInput('variant', 'something-else');
      const result = component['getVariantClasses']();
      expect(result.track).toBeDefined();
      expect(result.thumb).toBeDefined();
      expect(result.showIcon).toBe(false);
    });

    it.each([
      ['primary', false],
      ['primary', true],
      ['primary-icon', false],
      ['primary-icon', true],
      ['secondary', false],
      ['secondary', true],
      ['secondary-icon', false],
      ['secondary-icon', true],
      ['unknown', false],
      ['unknown', true],
    ])(
      'getVariantClasses returns correct values for %s variant with isOn = %s',
      (variant, isOn) => {
        fixture.componentRef.setInput('variant', variant);
        component.isOn.set(isOn);
        const result = component['getVariantClasses']();

        expect(result.track).toContain(isOn ? '#5570F166' : '#5570F11F');
        expect(result.thumb).toContain(isOn ? '#5570F1' : '#BBC5CB');

        expect(typeof result.showIcon).toBe('boolean');
      },
    );
  });
});
