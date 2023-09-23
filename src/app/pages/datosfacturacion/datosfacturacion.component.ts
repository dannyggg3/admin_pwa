import { ClientesService } from './../../servicios/clientes/clientes.service';

import { AlertasService } from 'src/app/servicios/alertas/alertas.service';
import { Component } from '@angular/core';
import { AppConfig } from 'src/app/config/config';

import { ProvinciasService } from 'src/app/servicios/provincias/provincias.service';
import {
  Ciudad,
  ListProvincias,
  RListProvincias,
} from 'src/app/interfaces/provincias';
import { ListClientes, RListClientes } from 'src/app/interfaces/clientes';
import { DatosfacturacionService } from 'src/app/servicios/datosfacturacion/datosfacturacion.service';
import {
  ListDatosFacturacion,
  RListDatosFacturacion,
} from 'src/app/interfaces/datosfacturacion';

declare var $: any;

@Component({
  selector: 'app-datosfacturacion',
  templateUrl: './datosfacturacion.component.html',
  styleUrls: ['./datosfacturacion.component.css'],
})
export class DatosfacturacionComponent {
  lista: ListDatosFacturacion[] = [];
  id: number = 0;
  cliente_id: number = 0;
  nombre: string = '';
  ruc_cedula: string = '';
  direccion: string = '';
  ciudad: string = '';
  telefono: string = '';
  tipo_documento_id: number = 0;
  estado: boolean = true;

  url = AppConfig.Url;

  listaProvincias: ListProvincias = {
    provincias: [],
    ciudades: [],
    parroquias: [],
  };

  listaClientes: ListClientes[] = [];

  constructor(
    private dFactuService: DatosfacturacionService,
    private alertasService: AlertasService,
    private provincias: ProvinciasService,
    private clientesService: ClientesService
  ) {}

  ngOnInit(): void {
    this.load();
    this.loadDirecciones();
    this.loadclientes();
  }

  load() {
    this.dFactuService.getAll().subscribe((data: any) => {
      const dataR: RListDatosFacturacion = data;
      if (dataR && dataR.correctProcess) {
        this.lista = dataR.data;
      }
    });
  }

  loadDirecciones() {
    this.provincias.get().subscribe((data: any) => {
      const dataR: RListProvincias = data;
      if (dataR && dataR.correctProcess) {
        this.listaProvincias = dataR.data;
      }
    });
  }

  loadclientes() {
    this.clientesService.getClientes().subscribe((data: any) => {
      const dataR: RListClientes = data;
      if (dataR && dataR.correctProcess) {
        this.listaClientes = dataR.data;
      }
    });
  }

  crearCategoria() {
    if (this.id === 0) {
      if (!this.direccion || !this.ruc_cedula || !this.tipo_documento_id) {
        // Validar que se ingresen los datos necesarios
        return;
      }
    }

    const data = {
      cliente_id: this.cliente_id,
      nombre: this.nombre,
      ruc_cedula: this.ruc_cedula,
      direccion: this.direccion,
      ciudad: this.ciudad,
      telefono: this.telefono,
      estado: this.estado ? '1' : '0',
      tipo_documento_id: this.tipo_documento_id,
    };

    if (this.id > 0) {
      this.dFactuService.update(data, this.id).subscribe((data) => {
        if (data && data.correctProcess) {
          this.alertasService.alertSuccess('Correcto', data.message);
          this.limpiar();
          this.load();
          this.hideModal();
        } else {
          if (data && data.message) {
            this.alertasService.alertDanger('Error', data.message);
          }
        }
      });
    } else {
      this.dFactuService.create(data).subscribe((data) => {
        if (data && data.correctProcess) {
          this.alertasService.alertSuccess('Correcto', data.message);
          this.limpiar();
          this.load();
          this.hideModal();
        } else {
          if (data && data.message) {
            this.alertasService.alertDanger('Error', data.message);
          }
        }
      });
    }
  }

  openModal() {
    $('#basicModal').modal('show');
  }

  hideModal() {
    $('#basicModal').modal('hide');
  }

  editar(cat: ListDatosFacturacion) {
    this.id = cat.id;
    this.estado = cat.estado ? true : false;
    this.cliente_id = cat.cliente_id;
    this.nombre = cat.nombre;
    this.ruc_cedula = cat.ruc_cedula;
    this.direccion = cat.direccion;
    this.ciudad = cat.ciudad;
    this.telefono = cat.telefono;
    this.tipo_documento_id = cat.tipo_documento_id;

    this.openModal();
  }

  nuevo() {
    this.id = 0;
    this.estado = true;
    this.direccion = '';
    this.cliente_id = 0;
    this.nombre = '';
    this.ruc_cedula = '';
    this.direccion = '';
    this.ciudad = '';
    this.telefono = '';
    this.tipo_documento_id = 0;

    this.openModal();
  }

  limpiar() {
    this.id = 0;
    this.estado = true;
    this.direccion = '';
    this.cliente_id = 0;
    this.nombre = '';
    this.ruc_cedula = '';
    this.direccion = '';
    this.ciudad = '';
    this.telefono = '';
    this.tipo_documento_id = 0;
  }

  update(cat: ListDatosFacturacion) {
    this.id = cat.id;
    this.estado = !cat.estado.toString().includes('1') ? true : false;
    this.cliente_id = cat.cliente_id;
    this.nombre = cat.nombre;
    this.ruc_cedula = cat.ruc_cedula;
    this.direccion = cat.direccion;
    this.ciudad = cat.ciudad;
    this.telefono = cat.telefono;
    this.tipo_documento_id = cat.tipo_documento_id;
    this.crearCategoria();
  }
}
