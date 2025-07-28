import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SharingTableComponent } from './sharing-table.component';
import { ActivatedRoute } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
import { of } from 'rxjs';

describe('SharingTableComponent', () => {
  let component: SharingTableComponent;
  let fixture: ComponentFixture<SharingTableComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SharingTableComponent],
      providers: [
        provideHttpClient(),
        {
          provide: ActivatedRoute,
          useValue: {
            queryParamMap: of({
              get: (key: string) => (key === 'page' ? '2' : null),
            }),
            queryParams: of({
              page: '0',
              size: '12',
            }),
          },
        },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(SharingTableComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
