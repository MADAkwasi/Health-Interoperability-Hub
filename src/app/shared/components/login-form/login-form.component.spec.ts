import { ComponentFixture, TestBed } from '@angular/core/testing';
import { LoginFormComponent } from './login-form.component';
import { ReactiveFormsModule } from '@angular/forms';
import { ButtonComponent } from '@shared/components/button/button.component';
import { InputComponent } from '@shared/components/input/input.component';
import { LucideAngularModule } from 'lucide-angular';

describe('LoginFormComponent', () => {
  let component: LoginFormComponent;
  let fixture: ComponentFixture<LoginFormComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [
        ReactiveFormsModule,
        ButtonComponent,
        InputComponent,
        LucideAngularModule,
        LoginFormComponent,
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(LoginFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create the login form component', () => {
    expect(component).toBeTruthy();
  });

  it('should initialize the form with email and password controls', () => {
    const form = component['authForm']();
    expect(form.contains('email')).toBe(true);
    expect(form.contains('password')).toBe(true);
  });

  it('should mark email as invalid if empty', () => {
    const emailControl = component['authFormControls']().email;
    emailControl?.setValue('');
    expect(emailControl?.valid).toBe(false);
  });

  it('should toggle password visibility', () => {
    const initialValue = component['isPasswordVisible']();
    component['handlePasswordVisibility']();
    expect(component['isPasswordVisible']()).toBe(!initialValue);
  });

  it('should not allow form submission if form is invalid', () => {
    const form = component['authForm']();
    form.setValue({ email: '', password: '' });
    expect(form.valid).toBe(false);
  });

  it('should allow form submission if form is valid', () => {
    const form = component['authForm']();
    form.setValue({ email: 'test@example.com', password: 'Exactly12!!!!' });
    expect(form.valid).toBe(true);
  });
});
