import { ComponentFixture, TestBed, fakeAsync, tick } from '@angular/core/testing';
import { SupportPageComponent } from './support.component';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { TicketService } from '@core/services/ticket/ticket.service';
import { AuthService } from '@core/services/auth/auth.service';
import { ToastService } from '@core/services/toast/toast.service';
import { InputComponent } from '../input/input.component';
import { ButtonComponent } from '../button/button.component';
import { LucideAngularModule } from 'lucide-angular';
import { CommonModule } from '@angular/common';
import { of, throwError } from 'rxjs';
import { delay } from 'rxjs/operators';
import { toastNotifications } from '@shared/constants/toast';
import { UserRole } from '@shared/models/userRoles';
import { checkFieldErrors } from '@shared/utils/helpers/errorHandlers';

describe('SupportPageComponent', () => {
  let component: SupportPageComponent;
  let fixture: ComponentFixture<SupportPageComponent>;
  let mockTicketService: jest.Mocked<Partial<TicketService>>;
  let mockAuthService: jest.Mocked<Partial<AuthService>>;
  let mockToastService: jest.Mocked<Partial<ToastService>>;

  beforeEach(async () => {
    mockTicketService = {
      createTicket: jest.fn().mockReturnValue(of({}).pipe(delay(100))),
    };

    mockAuthService = {
      getUserRole: jest.fn().mockReturnValue(UserRole.Patient),
    };

    mockToastService = {
      show: jest.fn(),
    };

    await TestBed.configureTestingModule({
      imports: [
        CommonModule,
        LucideAngularModule,
        ReactiveFormsModule,
        InputComponent,
        ButtonComponent,
        SupportPageComponent,
      ],
      providers: [
        FormBuilder,
        { provide: TicketService, useValue: mockTicketService },
        { provide: AuthService, useValue: mockAuthService },
        { provide: ToastService, useValue: mockToastService },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(SupportPageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create the component', () => {
    expect(component).toBeTruthy();
  });

  it('should initialize with default values', () => {
    expect(component['isSubmitting']()).toBe(false);
    expect(component['userRole']()).toBe(UserRole.Patient);
    expect(component['ticketForm'].value).toEqual({
      title: '',
      description: '',
    });
  });

  describe('ngOnInit', () => {
    it('should set user role from auth service', () => {
      expect(mockAuthService.getUserRole).toHaveBeenCalled();
      expect(component['userRole']()).toBe(UserRole.Patient);
    });
  });

  describe('Form Validation', () => {
    it('should validate title field', () => {
      const titleControl = component['ticketForm'].get('title');

      titleControl?.setValue('');
      expect(titleControl?.valid).toBeFalsy();

      titleControl?.setValue('ab');
      expect(titleControl?.valid).toBeFalsy();

      titleControl?.setValue('Valid Title');
      expect(titleControl?.valid).toBeTruthy();
    });

    it('should validate description field', () => {
      const descControl = component['ticketForm'].get('description');

      descControl?.setValue('');
      expect(descControl?.valid).toBeFalsy();

      descControl?.setValue('Too short');
      expect(descControl?.valid).toBeFalsy();

      descControl?.setValue('This is a valid description that meets length requirements');
      expect(descControl?.valid).toBeTruthy();
    });
  });

  describe('onSubmit', () => {
    it('should not submit if form is invalid', () => {
      component['ticketForm'].setValue({ title: '', description: '' });
      component['onSubmit']();

      expect(mockTicketService.createTicket).not.toHaveBeenCalled();
      expect(component['isSubmitting']()).toBe(false);
    });

    it('should submit valid form', fakeAsync(() => {
      const testData = {
        title: 'Test Ticket',
        description: 'This is a test ticket description',
      };

      component['ticketForm'].setValue(testData);
      component['onSubmit']();

      expect(component['isSubmitting']()).toBe(true);
      expect(mockTicketService.createTicket).toHaveBeenCalledWith(testData);

      tick(100);
      fixture.detectChanges();

      expect(component['isSubmitting']()).toBe(false);
      expect(mockToastService.show).toHaveBeenCalledWith(
        toastNotifications.operations.success,
        toastNotifications.status.success,
        toastNotifications.messages.ticketCreated,
      );
      expect(component['ticketForm'].value).toEqual({ title: null, description: null });
    }));

    it('should handle submission error', fakeAsync(() => {
      mockTicketService.createTicket.mockReturnValue(
        throwError(() => new Error('Failed')).pipe(delay(100)),
      );

      component['ticketForm'].setValue({
        title: 'Test Ticket',
        description: 'Valid description',
      });
      component['onSubmit']();

      tick(100);
      fixture.detectChanges();

      expect(component['isSubmitting']()).toBe(false);
      expect(mockToastService.show).toHaveBeenCalledWith(
        toastNotifications.operations.fail,
        toastNotifications.status.error,
        toastNotifications.messages.ticketFailed,
      );
    }));
  });

  describe('checkFieldErrors', () => {
    it('should use the imported checkFieldErrors function', () => {
      expect(component['checkFieldErrors']).toBe(checkFieldErrors);
    });
  });
});
