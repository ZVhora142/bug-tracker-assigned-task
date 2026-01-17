import { TestBed } from '@angular/core/testing';

import { Bugs } from './bugs';

describe('Bugs', () => {
  let service: Bugs;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Bugs);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
