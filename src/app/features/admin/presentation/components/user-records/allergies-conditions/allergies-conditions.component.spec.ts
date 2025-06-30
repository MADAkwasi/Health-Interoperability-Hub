import { ComponentFixture, TestBed, fakeAsync, tick } from '@angular/core/testing';
import { AllergiesConditionsComponent } from './allergies-conditions.component';
import { CommonModule, DOCUMENT } from '@angular/common';
import { LucideAngularModule } from 'lucide-angular';
import { ReactiveFormsModule } from '@angular/forms';
import {
  ListContainerComponent,
  BadgeListComponent,
  ModalComponent,
  InputComponent,
} from '@shared/components';
import { allergies, conditions } from '@shared/constants/user';

describe('AllergiesConditionsComponent', () => {
  let component: AllergiesConditionsComponent;
  let fixture: ComponentFixture<AllergiesConditionsComponent>;
  let document: Document;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [
        CommonModule,
        ReactiveFormsModule,
        LucideAngularModule,
        AllergiesConditionsComponent,
        ListContainerComponent,
        BadgeListComponent,
        ModalComponent,
        InputComponent,
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(AllergiesConditionsComponent);
    component = fixture.componentInstance;
    document = TestBed.inject(DOCUMENT);
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  describe('Initialization', () => {
    it('should initialize with default values', () => {
      expect(component.allergies).toEqual(allergies);
      expect(component.conditions).toEqual(conditions);
      expect(component.selectedBadge()).toBeNull();
      expect(component.selectedType()).toBeNull();
      expect(component.modalAction()).toBeNull();
      expect(component.isModalOpen()).toBe(false);
    });
  });

  describe('onSelectBadge', () => {
    it('should set selectedBadge and selectedType when clicking a new badge', () => {
      const testBadge = allergies[0];
      component.onSelectBadge(testBadge, 'ALLERGY');

      expect(component.selectedBadge()).toEqual(testBadge);
      expect(component.selectedType()).toEqual('ALLERGY');
    });

    it('should unset selectedBadge and selectedType when clicking the same badge', () => {
      const testBadge = allergies[0];
      component.onSelectBadge(testBadge, 'ALLERGY');
      component.onSelectBadge(testBadge, 'ALLERGY');

      expect(component.selectedBadge()).toBeNull();
      expect(component.selectedType()).toBeNull();
    });

    it('should set new badge when clicking a different badge', () => {
      const testBadge1 = allergies[0];
      const testBadge2 = allergies[1];

      component.onSelectBadge(testBadge1, 'ALLERGY');
      component.onSelectBadge(testBadge2, 'ALLERGY');

      expect(component.selectedBadge()).toEqual(testBadge2);
      expect(component.selectedType()).toEqual('ALLERGY');
    });
  });

  describe('onAction', () => {
    it('should set modal state for EDIT action', () => {
      const testBadge = allergies[0];
      component.onAction('EDIT', testBadge, 'ALLERGY');

      expect(component.selectedBadge()).toEqual(testBadge);
      expect(component.selectedType()).toEqual('ALLERGY');
      expect(component.modalAction()).toEqual('EDIT');
      expect(component.isModalOpen()).toBe(true);
    });

    it('should set modal state for DELETE action', () => {
      const testBadge = conditions[0];
      component.onAction('DELETE', testBadge, 'CONDITION');

      expect(component.selectedBadge()).toEqual(testBadge);
      expect(component.selectedType()).toEqual('CONDITION');
      expect(component.modalAction()).toEqual('DELETE');
      expect(component.isModalOpen()).toBe(true);
    });
  });

  describe('closeModal', () => {
    it('should reset modal state', () => {
      const testBadge = allergies[0];
      component.onAction('EDIT', testBadge, 'ALLERGY');
      component.closeModal();

      expect(component.selectedBadge()).toBeNull();
      expect(component.selectedType()).toBeNull();
      expect(component.modalAction()).toBeNull();
      expect(component.isModalOpen()).toBe(false);
    });
  });

  describe('editAction', () => {
    it('should return the input item', () => {
      const testBadge = allergies[0];
      const result = component.editAction(testBadge);
      expect(result).toBe(testBadge);
    });
  });

  describe('deleteAction', () => {
    it('should return the id of the input item', () => {
      const testBadge = allergies[0];
      const result = component.deleteAction(testBadge);
      expect(result).toBe(testBadge.id);
    });
  });

  describe('effect handling', () => {
    it('should add click event listener when selectedBadge is set', fakeAsync(() => {
      const addEventListenerSpy = jest.spyOn(document, 'addEventListener');
      const testBadge = allergies[0];

      component.onSelectBadge(testBadge, 'ALLERGY');
      tick();

      expect(addEventListenerSpy).toHaveBeenCalledWith('click', expect.any(Function));
    }));

    it('should remove click event listener when selectedBadge is null', fakeAsync(() => {
      const removeEventListenerSpy = jest.spyOn(document, 'removeEventListener');
      const testBadge = allergies[0];

      component.onSelectBadge(testBadge, 'ALLERGY');
      component.onSelectBadge(testBadge, 'ALLERGY'); // Unselect
      tick();

      expect(removeEventListenerSpy).toHaveBeenCalledWith('click', expect.any(Function));
    }));

    it('should handle outside click', fakeAsync(() => {
      const testBadge = allergies[0];
      component.onSelectBadge(testBadge, 'ALLERGY');
      tick();

      // Mock an outside click
      const mockElement = document.createElement('div');
      jest.spyOn(mockElement, 'closest').mockReturnValue(null);
      const mockEvent = { target: mockElement } as unknown as MouseEvent;

      component['handleOutsideClick'](mockEvent);

      expect(component.selectedBadge()).toBeNull();
    }));

    it('should not unselect when clicking inside menu', fakeAsync(() => {
      const testBadge = allergies[0];
      component.onSelectBadge(testBadge, 'ALLERGY');
      tick();

      // Mock an inside click
      const mockElement = document.createElement('div');
      jest.spyOn(mockElement, 'closest').mockReturnValue(document.createElement('div'));
      const mockEvent = { target: mockElement } as unknown as MouseEvent;

      component['handleOutsideClick'](mockEvent);

      expect(component.selectedBadge()).toEqual(testBadge);
    }));
  });
});
