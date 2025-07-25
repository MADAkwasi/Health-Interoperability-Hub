import { ComponentFixture, TestBed, fakeAsync, tick } from '@angular/core/testing';
import { PatientNotesComponent } from './patient-notes.component';
import { PatientService } from '@core/services/patient/patient.service';
import { ToastService } from '@core/services/toast/toast.service';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { of, throwError } from 'rxjs';
import { delay } from 'rxjs/operators';
import { toastNotifications } from '@shared/constants/toast';
import { InputComponent } from '@shared/components/input/input.component';
import { ButtonComponent } from '@shared/components/button/button.component';
import { DatePipe } from '@angular/common';
import { LoaderComponent } from '@shared/components/loader/loader.component';
import { LucideAngularModule } from 'lucide-angular';

describe('PatientNotesComponent', () => {
  let component: PatientNotesComponent;
  let fixture: ComponentFixture<PatientNotesComponent>;
  let mockPatientService: jest.Mocked<Partial<PatientService>>;
  let mockToastService: jest.Mocked<Partial<ToastService>>;

  const mockNotes = [
    { id: '1', title: 'Note 1', note: 'Content 1', createdAt: '2023-01-01' },
    { id: '2', title: 'Note 2', note: 'Content 2', createdAt: '2023-01-02' },
  ];

  beforeEach(async () => {
    jest.clearAllMocks();

    mockPatientService = {
      getPatientNotes: jest.fn().mockReturnValue(
        of({
          data: { content: mockNotes },
        }),
      ),
      postPatientNotes: jest.fn().mockReturnValue(
        of({
          data: {
            id: '3',
            title: 'Test Title',
            note: 'This is a valid test note content',
            createdAt: '2023-01-03',
          },
        }).pipe(delay(100)),
      ),
      deletePatientNotes: jest.fn().mockReturnValue(of({}).pipe(delay(100))),
    };

    mockToastService = {
      show: jest.fn(),
    };

    await TestBed.configureTestingModule({
      imports: [
        ReactiveFormsModule,
        LucideAngularModule,
        InputComponent,
        ButtonComponent,
        LoaderComponent,
        PatientNotesComponent,
      ],
      providers: [
        DatePipe,
        FormBuilder,
        { provide: PatientService, useValue: mockPatientService },
        { provide: ToastService, useValue: mockToastService },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(PatientNotesComponent);
    component = fixture.componentInstance;
  });

  describe('Initialization', () => {
    it('should create the component', () => {
      expect(component).toBeTruthy();
    });
  });

  describe('Form Submission', () => {
    it('should not submit if form is invalid', () => {
      component['noteForm'].setValue({ title: '', note: '' });
      component['onSubmit']();

      expect(mockPatientService.postPatientNotes).not.toHaveBeenCalled();
      expect(component['isPostingNotes']()).toBe(false);
    });

    it('should submit valid form', fakeAsync(() => {
      // First load the initial notes
      fixture.detectChanges();
      tick();
      fixture.detectChanges();

      const testTitle = 'Test Title';
      const testNote = 'This is a valid test note content';
      component['noteForm'].setValue({ title: testTitle, note: testNote });

      component['onSubmit']();
      expect(component['isPostingNotes']()).toBe(true);
      expect(mockPatientService.postPatientNotes).toHaveBeenCalledWith(testTitle, testNote);

      tick(100);
      fixture.detectChanges();

      expect(component['isPostingNotes']()).toBe(false);
      expect(component['patientNotes']()).toEqual([
        ...mockNotes,
        {
          id: '3',
          title: testTitle,
          note: testNote,
          createdAt: '2023-01-03',
        },
      ]);
    }));

    it('should handle successful note submission', fakeAsync(() => {
      component['noteForm'].setValue({ title: 'Title', note: 'Valid note content' });

      component['onSubmit']();
      tick(100);

      expect(mockToastService.show).toHaveBeenCalledWith(
        toastNotifications.operations.send,
        toastNotifications.status.success,
        toastNotifications.messages.noteSuccess,
      );
      expect(component['noteForm'].value).toEqual({ title: null, note: null });
    }));

    it('should handle error during note submission', fakeAsync(() => {
      component['noteForm'].setValue({ title: 'Title', note: 'Valid note content' });
      mockPatientService.postPatientNotes?.mockReturnValue(
        throwError(() => new Error('Failed to post')).pipe(delay(100)),
      );

      component['onSubmit']();
      tick(100);

      expect(mockToastService.show).toHaveBeenCalledWith(
        toastNotifications.operations.actionFail,
        toastNotifications.status.error,
        toastNotifications.messages.noteAddedFailure,
      );
      expect(component['isPostingNotes']()).toBe(false);
    }));
  });

  describe('Form Validation', () => {
    it('should validate title min length', () => {
      const titleControl = component['noteForm'].get('title');
      titleControl?.setValue('ab');
      expect(titleControl?.valid).toBeFalsy();
      titleControl?.setValue('abc');
      expect(titleControl?.valid).toBeTruthy();
    });

    it('should validate note min length', () => {
      const noteControl = component['noteForm'].get('note');
      noteControl?.setValue('too short');
      expect(noteControl?.valid).toBeFalsy();
      noteControl?.setValue('this is long enough');
      expect(noteControl?.valid).toBeTruthy();
    });
  });

  describe('Delete Note', () => {
    beforeEach(fakeAsync(() => {
      fixture.detectChanges();
      tick(100);
    }));

    it('should delete a note successfully', fakeAsync(() => {
      const noteId = '1';
      component['handleDeleteNote'](noteId);
      expect(component['isDeletingNotes']()).toBe(true);
      expect(mockPatientService.deletePatientNotes).toHaveBeenCalledWith(noteId);

      tick(100);
      fixture.detectChanges();

      expect(component['isDeletingNotes']()).toBe(false);
      expect(component['patientNotes']()).toEqual([
        { id: '2', title: 'Note 2', note: 'Content 2', createdAt: '2023-01-02' },
      ]);
      expect(mockToastService.show).toHaveBeenCalledWith(
        toastNotifications.operations.send,
        toastNotifications.status.success,
        toastNotifications.messages.noteDeleted,
      );
    }));
  });
});
