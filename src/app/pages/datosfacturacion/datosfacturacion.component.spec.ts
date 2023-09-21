import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DatosfacturacionComponent } from './datosfacturacion.component';

describe('DatosfacturacionComponent', () => {
  let component: DatosfacturacionComponent;
  let fixture: ComponentFixture<DatosfacturacionComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [DatosfacturacionComponent]
    });
    fixture = TestBed.createComponent(DatosfacturacionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
