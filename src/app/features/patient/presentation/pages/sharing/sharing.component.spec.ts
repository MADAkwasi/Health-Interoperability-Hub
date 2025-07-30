import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SharingPageComponent } from './sharing.component';
import { provideHttpClient } from '@angular/common/http';
import { ActivatedRoute } from '@angular/router';
import { of } from 'rxjs';

describe('SharingPageComponent', () => {
  let component: SharingPageComponent;
  let fixture: ComponentFixture<SharingPageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SharingPageComponent],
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

    fixture = TestBed.createComponent(SharingPageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create the app', () => {
    expect(component).toBeTruthy();
  });
});
