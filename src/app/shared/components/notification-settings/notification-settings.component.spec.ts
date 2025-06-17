import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { NotificationSettingsComponent } from './notification-settings.component';
import { ButtonComponent } from '../button/button.component';
import { SlideToggleComponent } from '../slide-toggle/slide-toggle.component';
import { SettingsHeadingComponent } from '../settings-heading/settings-heading.component';
import { LucideAngularModule } from 'lucide-angular';
import { UserRole } from '@shared/models/userRoles';

describe('NotificationSettingsComponent', () => {
  let component: NotificationSettingsComponent;
  let fixture: ComponentFixture<NotificationSettingsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [
        ReactiveFormsModule,
        LucideAngularModule,
        NotificationSettingsComponent,
        ButtonComponent,
        SlideToggleComponent,
        SettingsHeadingComponent,
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(NotificationSettingsComponent);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('userRole', UserRole.Provider);
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  describe('Role-based initialization', () => {
    it('should create correct form controls for provider', () => {
      const controls = component['formControls']();
      expect(controls).toEqual({
        notifyByEmail: expect.any(FormControl),
        notifyByInAppMessage: expect.any(FormControl),
        notifyBySMS: expect.any(FormControl),
        appointmentAlerts: expect.any(FormControl),
        patientMessages: expect.any(FormControl),
        systemUpdates: expect.any(FormControl),
      });
    });

    it('should create correct form controls for patient when role changes', () => {
      fixture.componentRef.setInput('userRole', UserRole.Patient);
      const controls = component['formControls']();
      expect(controls).toEqual({
        notifyByEmailAppointments: expect.any(FormControl),
        notifyEmailLabResults: expect.any(FormControl),
        notifyByEmailRefills: expect.any(FormControl),
        notifyByEmailPrescriptionReady: expect.any(FormControl),
        notifyByEmailAccountActivities: expect.any(FormControl),
        notifyBySMSAppointments: expect.any(FormControl),
        notifyBySMSRefills: expect.any(FormControl),
        notifyBySMSPrescriptionReady: expect.any(FormControl),
      });
    });
  });

  describe('Form grouping', () => {
    it('should create a form group with provider controls', () => {
      const form = component['notificationForm']();
      expect(form.contains('notifyByEmail')).toBeTruthy();
      expect(form.contains('notifyByInAppMessage')).toBeTruthy();
      expect(form.contains('systemUpdates')).toBeTruthy();
    });

    it('should update form group when role changes', () => {
      fixture.componentRef.setInput('userRole', UserRole.Patient);
      const form = component['notificationForm']();
      expect(form.contains('notifyByEmailAppointments')).toBeTruthy();
      expect(form.contains('notifyBySMSPrescriptionReady')).toBeTruthy();
      expect(form.contains('notifyByEmail')).toBeFalsy();
    });
  });

  describe('Form entries splitting', () => {
    it('should split provider controls correctly', () => {
      const firstSet = component['firstSet']();
      const secondSet = component['secondSet']();

      expect(firstSet.length).toBe(3);
      expect(secondSet.length).toBe(3);

      expect(firstSet[0][0]).toBe('notifyByEmail');
      expect(secondSet[0][0]).toBe('appointmentAlerts');
    });

    it('should split patient controls correctly', () => {
      fixture.componentRef.setInput('userRole', UserRole.Patient);
      const firstSet = component['firstSet']();
      const secondSet = component['secondSet']();

      expect(firstSet.length).toBe(5);
      expect(secondSet.length).toBe(3);

      expect(firstSet[0][0]).toBe('notifyByEmailAppointments');
      expect(secondSet[0][0]).toBe('notifyBySMSAppointments');
    });
  });

  describe('Cancel functionality', () => {
    it('should reset form to provider defaults', () => {
      const form = component['notificationForm']();
      form.patchValue({ notifyByEmail: false });
      form.markAsDirty();
      expect(form.dirty).toBeTruthy();

      component['handleCancel']();
      form.markAsPristine();
      expect(form.dirty).toBeFalsy();
      expect(form.value.notifyByEmail).toBe(true);
    });

    it('should reset form to patient defaults when role is patient', () => {
      fixture.componentRef.setInput('userRole', UserRole.Patient);
      const form = component['notificationForm']();
      form.patchValue({ notifyByEmailAppointments: false });
      form.markAsDirty();
      expect(form.dirty).toBeTruthy();

      component['handleCancel']();
      form.markAsPristine();
      expect(form.dirty).toBeFalsy();
      expect(form.value.notifyByEmailAppointments).toBe(true);
    });
  });

  describe('Template binding', () => {
    it('should display correct section titles for provider', () => {
      const compiled = fixture.nativeElement;
      const headings = compiled.querySelectorAll('app-settings-heading');
      expect(headings[1].getAttribute('ng-reflect-title')).toBe('Communication Channels');
      expect(headings[2].getAttribute('ng-reflect-title')).toBe('Notification Types');
    });

    it('should display correct section titles for patient', () => {
      fixture.componentRef.setInput('userRole', UserRole.Patient);
      fixture.detectChanges();
      const compiled = fixture.nativeElement;
      const headings = compiled.querySelectorAll('app-settings-heading');
      expect(headings[1].getAttribute('ng-reflect-title')).toBe('Email Notifications');
      expect(headings[2].getAttribute('ng-reflect-title')).toBe('SMS Notifications');
    });

    it('should render correct number of toggle switches', () => {
      const compiled = fixture.nativeElement;
      let toggles = compiled.querySelectorAll('app-slide-toggle');
      expect(toggles.length).toBe(6);

      fixture.componentRef.setInput('userRole', UserRole.Patient);
      fixture.detectChanges();
      toggles = compiled.querySelectorAll('app-slide-toggle');
      expect(toggles.length).toBe(8);
    });
  });

  describe('Form interaction', () => {
    it('should disable save button when form is pristine', () => {
      const compiled = fixture.nativeElement;
      const saveButton = compiled.querySelector('app-button[title="Save Changes"]');
      expect(saveButton.getAttribute('ng-reflect-disabled')).toBe('true');
    });

    it('should enable save button when form is dirty', () => {
      const form = component['notificationForm']();
      form.patchValue({ notifyByEmail: false });
      form.markAsDirty();
      fixture.detectChanges();

      const compiled = fixture.nativeElement;
      const saveButton = compiled.querySelector('app-button[title="Save Changes"]');
      expect(saveButton.getAttribute('ng-reflect-disabled')).toBe('false');
    });

    it('should enable cancel button when form is dirty', () => {
      const form = component['notificationForm']();
      form.patchValue({ notifyByEmail: false });
      form.markAsDirty();
      fixture.detectChanges();

      const compiled = fixture.nativeElement;
      const cancelButton = compiled.querySelector('app-button[title="Cancel"]');
      expect(cancelButton.getAttribute('ng-reflect-disabled')).toBe('false');
    });
  });
});
