/* eslint-disable @typescript-eslint/no-explicit-any */
import { ComponentFixture, fakeAsync, TestBed, tick } from '@angular/core/testing';
import { TableComponent } from './table.component';
import { ButtonComponent } from '../button/button.component';
import { Patient } from '@shared/models/patient';
import { By } from '@angular/platform-browser';
import { ActivatedRoute, convertToParamMap } from '@angular/router';
import { of } from 'rxjs';

describe('TableComponent', () => {
  let component: TableComponent;
  let fixture: ComponentFixture<TableComponent>;
  let mockPatients: Patient[];
  let mockActivatedRoute: any;

  beforeEach(async () => {
    mockActivatedRoute = {
      queryParams: of({ page: '1' }),
      queryParamMap: of(convertToParamMap({ page: '1' })),
    };

    await TestBed.configureTestingModule({
      imports: [TableComponent, ButtonComponent],
      providers: [
        {
          provide: ActivatedRoute,
          useValue: mockActivatedRoute,
        },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(TableComponent);
    component = fixture.componentInstance;

    mockPatients = [
      {
        id: '1',
        firstName: 'John',
        lastName: 'Doe',
        dateOfBirth: '11/22/33',
        phoneNumber: '123456',
      },
      {
        id: '2',
        firstName: 'Jane',
        lastName: 'Smith',
        dateOfBirth: '44/55/66',
        phoneNumber: '7890',
      },
    ];

    fixture.componentRef.setInput('headCols', ['Name', 'Date of Birth', 'Phone Number', 'Actions']);
    fixture.componentRef.setInput('data', mockPatients);

    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should display correct header columns', () => {
    const headerCells = fixture.debugElement.queryAll(By.css('thead th'));
    expect(headerCells.length).toBe(4);
    expect(headerCells[0].nativeElement.textContent).toContain('Name');
    expect(headerCells[1].nativeElement.textContent).toContain('Date of Birth');
    expect(headerCells[2].nativeElement.textContent).toContain('Phone Number');
    expect(headerCells[3].nativeElement.textContent).toContain('Actions');
  });

  it('should display correct patient data', () => {
    const rows = fixture.debugElement.queryAll(By.css('tbody tr'));
    expect(rows.length).toBe(2);

    const firstRowCells = rows[0].queryAll(By.css('td'));
    expect(firstRowCells[0].nativeElement.textContent).toContain('JD');
    expect(firstRowCells[0].nativeElement.textContent).toContain('John Doe');

    expect(firstRowCells[1].nativeElement.textContent).toContain('1');

    expect(firstRowCells[2].nativeElement.textContent).toContain('11/22/33');

    expect(firstRowCells[3].nativeElement.textContent).toContain('123456');
  });

  it('should generate correct patient initials', () => {
    expect(component['getPatientInitials']('John', 'Doe')).toBe('JD');
    expect(component['getPatientInitials']('Alice', 'Cooper')).toBe('AC');
  });

  it('should limit view to 12 patients per page', () => {
    const manyPatients = Array(15)
      .fill(0)
      .map((_, i) => ({
        id: i.toString(),
        firstName: `Patient${i}`,
        lastName: `Last${i}`,
        dateOfBirth: `01/01/200${i}`,
        phoneNumber: `123234${i}`,
      }));

    fixture.componentRef.setInput('data', manyPatients);
    fixture.detectChanges();

    expect(component['pageItems']().length).toBe(12);
  });

  it('should emit action event when button is clicked', () => {
    const actionButton = jest.spyOn(component.action, 'emit');

    const button = fixture.debugElement.query(By.css('app-button'));

    const mockEvent = {
      stopPropagation: jest.fn(),
      preventDefault: jest.fn(),
    } as unknown as Event;

    button.triggerEventHandler('clickEvent', mockEvent);

    expect(actionButton).toHaveBeenCalledWith('1');
  });

  it('should handle empty data gracefully', () => {
    fixture.componentRef.setInput('data', []);
    fixture.detectChanges();

    const rows = fixture.debugElement.queryAll(By.css('tbody tr'));
    expect(rows.length).toBe(1);
  });

  it('should display correct number of action buttons', () => {
    const buttons = fixture.debugElement.queryAll(By.directive(ButtonComponent));
    expect(buttons.length).toBe(mockPatients.length);
  });

  it('should display all patient data fields', () => {
    const rows = fixture.debugElement.queryAll(By.css('tbody tr'));
    const firstRowCells = rows[0].queryAll(By.css('td'));

    expect(firstRowCells[0].nativeElement.textContent).toContain('JD');
    expect(firstRowCells[0].nativeElement.textContent).toContain('John Doe');

    expect(firstRowCells[1].nativeElement.textContent).toContain('1');

    expect(firstRowCells[2].nativeElement.textContent).toContain('11/22/33');

    expect(firstRowCells[3].nativeElement.textContent).toContain('123456');
  });

  describe('constructor queryParams handling', () => {
    it('should set currentPage to 1 when no page param is provided', () => {
      expect(component['currentPage']()).toBe(1);
    });

    it('should set currentPage to the provided page number when valid', fakeAsync(() => {
      mockActivatedRoute.queryParams = of({ page: '3' });

      fixture = TestBed.createComponent(TableComponent);
      component = fixture.componentInstance;
      fixture.componentRef.setInput('headCols', [
        'Name',
        'Date of Birth',
        'Phone Number',
        'Actions',
      ]);
      fixture.componentRef.setInput('data', mockPatients);

      fixture.detectChanges();
      tick();

      expect(component['currentPage']()).toBe(3);
    }));

    it('should handle string page numbers and convert them to numbers', fakeAsync(() => {
      mockActivatedRoute.queryParams = of({ page: '5' });

      fixture = TestBed.createComponent(TableComponent);
      component = fixture.componentInstance;
      fixture.componentRef.setInput('headCols', [
        'Name',
        'Date of Birth',
        'Phone Number',
        'Actions',
      ]);
      fixture.componentRef.setInput('data', mockPatients);

      fixture.detectChanges();
      tick();

      expect(component['currentPage']()).toBe(5);
    }));

    it('should default to page 1 when page param is NaN', () => {
      mockActivatedRoute.queryParams = of({ page: 'invalid' });

      expect(component['currentPage']()).toBe(1);
    });

    it('should default to page 1 when page param is missing', () => {
      mockActivatedRoute.queryParams = of({});

      expect(component['currentPage']()).toBe(1);
    });

    it('should default to page 1 when page param is empty string', () => {
      mockActivatedRoute.queryParams = of({ page: '' });

      expect(component['currentPage']()).toBe(1);
    });

    it('should handle decimal numbers by truncating them', fakeAsync(() => {
      mockActivatedRoute.queryParams = of({ page: '2.99' });

      fixture = TestBed.createComponent(TableComponent);
      component = fixture.componentInstance;
      fixture.componentRef.setInput('headCols', [
        'Name',
        'Date of Birth',
        'Phone Number',
        'Actions',
      ]);
      fixture.componentRef.setInput('data', mockPatients);

      fixture.detectChanges();
      tick();

      expect(component['currentPage']()).toBe(2);
    }));
  });
});
