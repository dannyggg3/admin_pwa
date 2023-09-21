import { TestBed } from '@angular/core/testing';

import { DatosfacturacionService } from './datosfacturacion.service';

describe('DatosfacturacionService', () => {
  let service: DatosfacturacionService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(DatosfacturacionService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
