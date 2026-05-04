import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CambioContrasenaAdminNegocio } from './cambio-contrasena-admin-negocio';

describe('CambioContrasenaAdminNegocio', () => {
  let component: CambioContrasenaAdminNegocio;
  let fixture: ComponentFixture<CambioContrasenaAdminNegocio>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CambioContrasenaAdminNegocio]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CambioContrasenaAdminNegocio);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
