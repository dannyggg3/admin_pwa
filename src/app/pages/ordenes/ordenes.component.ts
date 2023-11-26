import { Component } from '@angular/core';
import { AppConfig } from 'src/app/config/config';
import { Factura, IRLordenes, Orden } from 'src/app/interfaces/ordenes';
import { AlertasService } from 'src/app/servicios/alertas/alertas.service';
import { ClientesService } from 'src/app/servicios/clientes/clientes.service';
import { LoadingSpinnerService } from 'src/app/servicios/loading-spinner.service';
import { OrdenesService } from 'src/app/servicios/ordenes/ordenes.service';

@Component({
  selector: 'app-ordenes',
  templateUrl: './ordenes.component.html',
  styleUrls: ['./ordenes.component.css'],
})
export class OrdenesComponent {
  ordenes: Orden[] = [];

  datosOriginales: any[] = []; // Tus datos originales
  datosFiltrados: any[] = [];
  datosPorPagina = 10;
  paginaActual = 1;

  constructor(
    private orden: OrdenesService,
    private alertasService: AlertasService,

    private loading: LoadingSpinnerService
  ) {}

  ngOnInit(): void {
    this.load();
  }

  load() {
    this.loading.show();
    this.orden.getAll().subscribe((data: any) => {
      this.loading.hide();
      const dataR: IRLordenes = data;
      if (dataR && dataR.correctProcess) {
        this.ordenes = dataR.data;
        this.datosOriginales = dataR.data;
        this.datosFiltrados = dataR.data;
      }
    });
  }

  pdf(f: Factura) {
    const url = `${AppConfig.Url}/storage/xml/1801971969001/${f.numero_autorizacion}.pdf`;
    //abrir url en nueva pesataña
    window.open(url, '_blank');

    // this.loading.show();
    // this.orden.generaFactura(f.ordenes_id).subscribe((data: any) => {
    //   this.loading.hide();
    //   const dataR: any = data;
    //   if (dataR && dataR.correctProcess) {
    //     dataR.data.numero_autorizacion;

    //   }
    // });
  }

  generaFactura(orden: Orden) {
    if (orden.factura) {
      if (orden.factura.estado == 'AUTORIZADO') {
        this.pdf(orden.factura);
        return;
      }
    }

    this.loading.show();
    this.orden.generaFactura(orden.id).subscribe((data: any) => {
      this.loading.hide();
      const dataR: any = data;
      if (dataR && dataR.correctProcess) {
        this.load();
      } else {
        this.alertasService.alertWarning('', dataR.message);
      }
    });
  }

  filtrarDatos(filtro: any): void {
    const text = filtro.target.value;

    //filtra por todos los campos
    const datosFiltrados = this.datosOriginales.filter((orden) =>
      JSON.stringify(orden).toLowerCase().includes(text.toLowerCase())
    );

    this.datosFiltrados = datosFiltrados;

    console.log(this.datosFiltrados);
  }

  obtenerDatosPaginados(): any[] {
    const inicio = (this.paginaActual - 1) * this.datosPorPagina;
    const fin = inicio + this.datosPorPagina;
    return this.datosFiltrados.slice(inicio, fin);
  }

  cambiarPagina(nuevaPagina: number): void {
    this.paginaActual = nuevaPagina;
  }
}
