import { AlertasService } from 'src/app/servicios/alertas/alertas.service';
import { Component } from '@angular/core';
import { AppConfig } from 'src/app/config/config';

import { DatosfacturacionService } from 'src/app/servicios/datosfacturacion/datosfacturacion.service';
import {
  ListDatosFacturacion,
  RListDatosFacturacion,
} from 'src/app/interfaces/datosfacturacion';
import { EmpresaService } from 'src/app/servicios/empresa/empresa.service';
import { Empresa, RListEmpresa } from 'src/app/interfaces/empresa';

declare var $: any;

@Component({
  selector: 'app-empresa',
  templateUrl: './empresa.component.html',
  styleUrls: ['./empresa.component.css'],
})
export class EmpresaComponent {
  lista: ListDatosFacturacion[] = [];
  archivoSeleccionado: File | null = null;
  url = AppConfig.Url;

  datosEmpresa: Empresa = {
    id: 1,
    ruc: '',
    razon_social: '',
    direccion: '',
    obligado_contabilidad: false,
    regimen: '',
    logo: '',
    ambiente: '',
    establecimiento: '',
    punto_emision: '',
    secuencial: '',
    archivop12: '',
    usuario: '',
    clave: '',
  };

  constructor(
    private empresa: EmpresaService,
    private alertasService: AlertasService
  ) {}

  onArchivoSeleccionado(event: any) {
    this.archivoSeleccionado = event.target.files[0] as File;
  }

  ngOnInit(): void {
    this.load();
  }

  load() {
    this.empresa.get().subscribe((data: any) => {
      const dataR: RListEmpresa = data;
      if (dataR && dataR.correctProcess) {
        this.datosEmpresa = dataR.data;
      }
    });
  }

  guardarCambios() {
    if (
      !this.datosEmpresa.direccion ||
      !this.datosEmpresa.ruc ||
      !this.datosEmpresa.razon_social
    ) {
      // Validar que se ingresen los datos necesarios
      return;
    }

    const formData = new FormData();
    formData.append('id', this.datosEmpresa.id.toString());
    formData.append('ruc', this.datosEmpresa.ruc);
    formData.append('razon_social', this.datosEmpresa.razon_social);
    formData.append('direccion', this.datosEmpresa.direccion);
    formData.append(
      'obligado_contabilidad',
      this.datosEmpresa.obligado_contabilidad
    );
    formData.append('regimen', this.datosEmpresa.regimen);
    formData.append('logo', this.datosEmpresa.logo);
    formData.append('ambiente', this.datosEmpresa.ambiente);
    formData.append('establecimiento', this.datosEmpresa.establecimiento);
    formData.append('punto_emision', this.datosEmpresa.punto_emision);
    formData.append('secuencial', this.datosEmpresa.secuencial);
    formData.append('archivop12', this.datosEmpresa.archivop12);
    formData.append('usuario', this.datosEmpresa.usuario);
    formData.append('clave', this.datosEmpresa.clave);
    formData.append(
      'filep12',
      this.archivoSeleccionado ? this.archivoSeleccionado : ''
    );

    this.empresa.update(formData, 1).subscribe((data) => {
      if (data && data.correctProcess) {
        this.alertasService.alertSuccess('Correcto', data.message);
        this.load();
      } else {
        if (data && data.message) {
          this.alertasService.alertDanger('Error', data.message);
        }
      }
    });
  }
}
