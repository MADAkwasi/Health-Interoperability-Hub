import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SharingTableComponent } from './sharing-table.component';

describe('SharingTableComponent', () => {
  let component: SharingTableComponent;
  let fixture: ComponentFixture<SharingTableComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SharingTableComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(SharingTableComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
