import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ImmunizationComponent } from './immunization.component';
import { Router } from '@angular/router';
import { provideRouter } from '@angular/router';
import { ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ListContainerComponent, InputComponent, ModalComponent } from '@shared/components';
import { LucideAngularModule } from 'lucide-angular';

describe('ImmunizationComponent', () => {
  let component: ImmunizationComponent;
  let fixture: ComponentFixture<ImmunizationComponent>;
  let router: Router;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [
        ImmunizationComponent,
        CommonModule,
        ReactiveFormsModule,
        ListContainerComponent,
        InputComponent,
        ModalComponent,
        LucideAngularModule,
      ],
      providers: [
        provideRouter([]), // Mock router for navigation
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(ImmunizationComponent);
    component = fixture.componentInstance;
    router = TestBed.inject(Router);
    fixture.detectChanges();
  });

  it('should create the component', () => {
    expect(component).toBeTruthy();
  });

  it('should initialize the form with empty values and required validators', () => {
    expect(component.immunizationFrom).toBeTruthy();
    expect(component.name.value).toBe('');
    expect(component.name.valid).toBe(false);
    expect(component.duration.value).toBe('');
    expect(component.duration.valid).toBe(false);
  });

  it('should validate form when values are entered', () => {
    component.name.setValue('Yellow Fever');
    component.duration.setValue('10 years');
    expect(component.immunizationFrom.valid).toBe(true);
  });

  it('should toggle modal visibility on toggleAddModal', () => {
    expect(component.isAddMedicationModalOpen).toBe(false);
    component.toggleAddModal();
    expect(component.isAddMedicationModalOpen).toBe(true);
    component.toggleAddModal();
    expect(component.isAddMedicationModalOpen).toBe(false);
  });

  it('should call toggleAddModal on saveChanges', () => {
    const spy = jest.spyOn(component, 'toggleAddModal');
    component.saveChanges();
    expect(spy).toHaveBeenCalled();
  });

  it('should call toggleAddModal on cancelAddModal', () => {
    const spy = jest.spyOn(component, 'toggleAddModal');
    component.cancelAddModal();
    expect(spy).toHaveBeenCalled();
  });

  it('should navigate to all immunizations when visitAllImmunizations is called', () => {
    const patientId = '12345';
    fixture.componentRef.setInput('patient', { id: patientId });

    const routerSpy = jest.spyOn(router, 'navigate');
    component.visitAllImmunizations();

    expect(routerSpy).toHaveBeenCalledWith(['/provider', 'patients', patientId, 'immunizations']);
  });

  it('should return correct FormControl from name getter', () => {
    const nameControl = component.immunizationFrom.get('name');
    expect(component.name).toBe(nameControl);
  });

  it('should return correct FormControl from duration getter', () => {
    const durationControl = component.immunizationFrom.get('duration');
    expect(component.duration).toBe(durationControl);
  });
});
