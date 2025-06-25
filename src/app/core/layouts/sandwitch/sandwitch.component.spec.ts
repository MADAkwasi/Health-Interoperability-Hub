import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SandwitchLayoutComponent } from './sandwitch.component';
import { provideHttpClient } from '@angular/common/http';

describe('SandwitchLayoutComponent', () => {
  let component: SandwitchLayoutComponent;
  let fixture: ComponentFixture<SandwitchLayoutComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SandwitchLayoutComponent],
      providers: [provideHttpClient()],
    }).compileComponents();

    fixture = TestBed.createComponent(SandwitchLayoutComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create the app', () => {
    expect(component).toBeTruthy();
  });
});
