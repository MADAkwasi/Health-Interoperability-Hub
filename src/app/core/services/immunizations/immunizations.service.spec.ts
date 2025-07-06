import { TestBed } from '@angular/core/testing';

import { ImmunizationsService } from './immunizations.service';

describe('ImmunizationsService', () => {
  let service: ImmunizationsService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ImmunizationsService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
