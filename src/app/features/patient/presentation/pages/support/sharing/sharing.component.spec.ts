import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SharingComponent } from './sharing.component';
import { RouterTestingModule } from '@angular/router/testing';

describe('SharingComponent', () => {
  let component: SharingComponent;
  let fixture: ComponentFixture<SharingComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SharingComponent, RouterTestingModule],
    }).compileComponents();

    fixture = TestBed.createComponent(SharingComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
