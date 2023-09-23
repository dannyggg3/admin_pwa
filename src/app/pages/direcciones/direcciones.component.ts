import { ClientesService } from './../../servicios/clientes/clientes.service';
import { Parroquia } from './../../interfaces/direccionesentrega';
import { AlertasService } from 'src/app/servicios/alertas/alertas.service';
import { Component } from '@angular/core';
import { AppConfig } from 'src/app/config/config';
import { DireccionesService } from 'src/app/servicios/direcciones/direcciones.service';

import {
  DireccionesEntrega,
  RListDireccionesEntrega,
} from 'src/app/interfaces/direccionesentrega';
import { ProvinciasService } from 'src/app/servicios/provincias/provincias.service';
import {
  Ciudad,
  ListProvincias,
  RListProvincias,
} from 'src/app/interfaces/provincias';
import { ListClientes, RListClientes } from 'src/app/interfaces/clientes';

declare var $: any;

@Component({
  selector: 'app-direcciones',
  templateUrl: './direcciones.component.html',
  styleUrls: ['./direcciones.component.css'],
})
export class DireccionesComponent {
  estado: boolean = true;
  lista: DireccionesEntrega[] = [];
  id: number = 0;
  cliente_id: number = 0;
  cedula: string = '';
  provincia_id: string = '';
  ciudad_id: string = '';
  parroquia_id: string = '';
  comentario: string = '';
  direccion: string = '';

  url = AppConfig.Url;

  listaProvincias: ListProvincias = {
    provincias: [],
    ciudades: [],
    parroquias: [],
  };

  ciudadesFilter: Ciudad[] = [];
  parroquiasFilter: Parroquia[] = [];
  listaClientes: ListClientes[] = [];

  constructor(
    private direccionesService: DireccionesService,
    private alertasService: AlertasService,
    private provincias: ProvinciasService,
    private clientesService: ClientesService
  ) {}

  ngOnInit(): void {
    this.load();
    this.loadDirecciones();
    this.loadclientes();
  }

  selectProvincia() {
    this.ciudadesFilter = this.listaProvincias.ciudades.filter(
      (x) => x.provincias_id == this.provincia_id
    );
  }

  selectCiudad() {
    this.parroquiasFilter = this.listaProvincias.parroquias.filter(
      (x) => x.ciudad_id == this.ciudad_id
    );
  }

  load() {
    this.direccionesService.getAll().subscribe((data: any) => {
      const dataR: RListDireccionesEntrega = data;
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
      if (!this.parroquia_id) {
        // Validar que se ingresen los datos necesarios
        return;
      }
    }

    const data = {
      cliente_id: this.cliente_id,
      cedula: this.cedula,
      direccion: this.direccion,
      estado: this.estado ? '1' : '0',
      parroquia_id: this.parroquia_id,
      comentarios: this.comentario,
    };

    if (this.id > 0) {
      this.direccionesService.update(data, this.id).subscribe((data) => {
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
      this.direccionesService.create(data).subscribe((data) => {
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

  editar(cat: DireccionesEntrega) {
    this.direccion = cat.direccion;
    this.estado = cat.estado ? true : false;
    this.cedula = cat.cedula;
    this.comentario = cat.comentarios;
    this.parroquia_id = cat.parroquia_id;
    this.ciudad_id = cat.parroquia.ciudad_id;
    this.provincia_id = cat.provincia.id;
    this.cliente_id = cat.cliente_id;
    this.id = cat.id;
    this.ciudad_id = cat.parroquia.ciudad_id;

    this.ciudadesFilter = this.listaProvincias.ciudades.filter(
      (x) => x.provincias_id == this.provincia_id
    );

    this.parroquiasFilter = this.listaProvincias.parroquias.filter(
      (x) => x.ciudad_id == this.ciudad_id
    );

    this.openModal();
  }

  nuevo() {
    this.id = 0;
    this.estado = true;
    this.direccion = '';
    this.cedula = '';
    this.comentario = '';
    this.parroquia_id = '';
    this.ciudad_id = '';
    this.provincia_id = '';
    this.cliente_id = 0;
    this.openModal();
  }

  limpiar() {
    this.id = 0;
    this.estado = true;
    this.direccion = '';
    this.cedula = '';
    this.comentario = '';
    this.parroquia_id = '';
    this.ciudad_id = '';
    this.provincia_id = '';
    this.ciudad_id = '';
    this.cliente_id = 0;
  }

  update(cat: DireccionesEntrega) {
    this.direccion = cat.direccion;
    this.estado = !cat.estado.toString().includes('1') ? true : false;
    this.cedula = cat.cedula;
    this.comentario = cat.comentarios;
    this.parroquia_id = cat.parroquia_id;
    this.ciudad_id = cat.parroquia.ciudad_id;
    this.provincia_id = cat.provincia.id;
    this.cliente_id = cat.cliente_id;
    this.id = cat.id;
    this.ciudad_id = cat.parroquia.ciudad_id;

    this.crearCategoria();
  }
}
