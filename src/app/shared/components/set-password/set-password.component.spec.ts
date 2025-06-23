import { render } from '@testing-library/angular';
import { SetPasswordComponent } from './set-password.component';
import { InputComponent } from '../input/input.component';
import { ButtonComponent } from '../button/button.component';
import { LucideAngularModule } from 'lucide-angular';
import { ReactiveFormsModule } from '@angular/forms';
import { Router, provideRouter } from '@angular/router';
import { AuthComponent } from '../auth/auth.component';
import { APP_ROUTES } from '../../../app.routes';

describe('SetPasswordComponent', () => {
  const setup = async () => {
    const mockRouter = {
      navigate: jest.fn(),
    };

    return await render(SetPasswordComponent, {
      imports: [
        InputComponent,
        ButtonComponent,
        LucideAngularModule,
        ReactiveFormsModule,
        AuthComponent,
      ],
      providers: [{ provide: Router, useValue: mockRouter }, provideRouter(APP_ROUTES)],
    });
  };

  it('should create', async () => {
    const { fixture } = await setup();
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should initialize with password visibility hidden', async () => {
    const { fixture } = await setup();
    const component = fixture.componentInstance;
    expect(component['isFirstPasswordVisible']()).toBe(false);
    expect(component['isSecondPasswordVisible']()).toBe(false);
  });

  describe('Form Validation', () => {
    it('should be invalid when empty', async () => {
      const { fixture } = await setup();
      const component = fixture.componentInstance;
      expect(component['passwordForm'].invalid).toBe(true);
    });

    it('should be invalid when passwords do not match', async () => {
      const { fixture } = await setup();
      const component = fixture.componentInstance;

      component['passwordForm'].controls.password.setValue('Password123!');
      component['passwordForm'].controls.confirmPassword.setValue('Different123!');

      expect(component['passwordForm'].invalid).toBe(true);
      expect(component['passwordForm'].hasError('passwordsMismatch')).toBe(true);
    });

    it('should be valid when passwords match and meet requirements', async () => {
      const { fixture } = await setup();
      const component = fixture.componentInstance;

      const validPassword = 'ValidPassword123!@';

      component['passwordForm'].controls.password.setValue(validPassword);
      component['passwordForm'].controls.confirmPassword.setValue(validPassword);

      component['passwordForm'].controls.password.markAsTouched();
      component['passwordForm'].controls.confirmPassword.markAsTouched();
      fixture.detectChanges();

      expect(component['passwordForm'].valid).toBe(true);
    });
  });

  describe('Password Visibility Toggle', () => {
    it('should toggle first password visibility', async () => {
      const { fixture } = await setup();
      const component = fixture.componentInstance;

      component['togglePasswordVisibility']('first');
      expect(component['isFirstPasswordVisible']()).toBe(true);

      component['togglePasswordVisibility']('first');
      expect(component['isFirstPasswordVisible']()).toBe(false);
    });

    it('should toggle second password visibility', async () => {
      const { fixture } = await setup();
      const component = fixture.componentInstance;

      component['togglePasswordVisibility']('second');
      expect(component['isSecondPasswordVisible']()).toBe(true);

      component['togglePasswordVisibility']('other'); // Test with non-first value
      expect(component['isSecondPasswordVisible']()).toBe(false);
    });
  });

  describe('Form Submission', () => {
    it('should navigate to login on submit', async () => {
      const { fixture } = await setup();
      const component = fixture.componentInstance;
      const router = fixture.debugElement.injector.get(Router);

      component['passwordForm'].controls.password.setValue('ValidPassword123!');
      component['passwordForm'].controls.confirmPassword.setValue('ValidPassword123!');

      component['onSubmit']();

      expect(router.navigate).toHaveBeenCalledWith(['/login']);
    });

    it('should not navigate if form is invalid', async () => {
      const { fixture } = await setup();
      const component = fixture.componentInstance;
      const router = fixture.debugElement.injector.get(Router);

      component['onSubmit']();

      expect(router.navigate).not.toHaveBeenCalled();
    });
  });
});
