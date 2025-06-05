import { ComponentFixture, TestBed } from '@angular/core/testing';
import { LoginFormComponent } from './login-form.component';
import { ReactiveFormsModule } from '@angular/forms';
import { ButtonComponent } from '@libs/components/button/button.component';
import { InputComponent } from '@libs/components/input/input.component';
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

  it('should initialize the form with adminID and password controls', () => {
    const form = component['authForm'];
    expect(form.contains('adminID')).toBe(true);
    expect(form.contains('password')).toBe(true);
  });

  it('should mark adminID as invalid if empty', () => {
    const adminIDControl = component['authFormControls'].adminID;
    adminIDControl.setValue('');
    expect(adminIDControl.valid).toBe(false);
  });

  it('should toggle password visibility', () => {
    const initialValue = component['isPasswordVisible']();
    component['handlePasswordVisibility']();
    expect(component['isPasswordVisible']()).toBe(!initialValue);
  });

  it('should not allow form submission if form is invalid', () => {
    const form = component['authForm'];
    form.setValue({ adminID: '', password: '' });
    expect(form.valid).toBe(false);
  });

  it('should allow form submission if form is valid', () => {
    const form = component['authForm'];
    form.setValue({ adminID: 'test@example.com', password: '12345678' });
    expect(form.valid).toBe(true);
  });
});
