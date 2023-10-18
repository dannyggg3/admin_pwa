import { Component } from '@angular/core';
import { RListVariantes } from 'src/app/interfaces/variantes';
import { AlertasService } from 'src/app/servicios/alertas/alertas.service';
import { ProductosService } from 'src/app/servicios/productos/productos.service';
import { VariantesService } from 'src/app/servicios/variantes/variantes.service';
import { Subject, debounceTime, distinctUntilChanged } from 'rxjs';
import { RListaProductos } from 'src/app/interfaces/productos';
import { AppConfig } from 'src/app/config/config';
declare var $: any;

@Component({
  selector: 'app-variantes',
  templateUrl: './variantes.component.html',
  styleUrls: ['./variantes.component.css'],
})
export class VariantesComponent {
  private updateStockSubject = new Subject<{
    newStock: string;
    variante: any;
  }>();
  url = AppConfig.Url;
  lista: RListaProductos | any;

  //VARIANTES
  color: string = '';
  codigo_color: string = '';
  talla: string = '';
  cantidad: number = 0;
  precioVariante: number = 0;
  idVariante: number = 0;
  estadoVariente: boolean = true;
  idProductVariante: number = 0;
  imagenSeleccionada: File | null = null;
  imagen: string = '';

  listaVariantes: RListVariantes | any;

  constructor(
    private productosService: ProductosService,
    private variantesService: VariantesService,
    private alertasService: AlertasService
  ) {
    // Configura el observador con debounceTime y distinctUntilChanged
    this.updateStockSubject
      .pipe(
        debounceTime(1000), // Espera 1 segundo después de la última entrada
        distinctUntilChanged() // Solo actualiza si el valor cambió
      )
      .subscribe(
        ({ newStock, variante }: { newStock: string; variante: any }) => {
          this.updateStock(newStock, variante); // Realiza la actualización aquí
        }
      );
  }

  ngOnInit(): void {
    this.load();
  }

  onImagenSeleccionada(event: any) {
    this.imagenSeleccionada = event.target.files[0] as File;
  }

  load() {
    this.productosService.getAll().subscribe((data: RListaProductos | any) => {
      if (data && data.correctProcess) {
        this.lista = data;
      }
    });
  }

  guardarVariante() {
    if (this.idProductVariante > 0) {
      //valida los campos

      if (
        !this.color ||
        !this.talla ||
        !this.cantidad ||
        !this.precioVariante
      ) {
        this.alertasService.alertDanger('Validar', 'Complete todos los campos');
        return;
      }

      if (this.codigo_color.length < 6) {
        this.alertasService.alertDanger(
          'Validar',
          'El codigo de color debe tener 6 caracteres'
        );

        return;
      }

      if (this.cantidad <= 0) {
        this.alertasService.alertDanger(
          'Validar',
          'La cantidad debe ser mayor a 0'
        );
        return;
      }

      if (this.precioVariante <= 0) {
        this.alertasService.alertDanger(
          'Validar',
          'El precio debe ser mayor a 0'
        );

        return;
      }

      if (this.color.length < 2) {
        this.alertasService.alertDanger(
          'Validar',
          'El color debe tener minimo 2 caracteres'
        );

        return;
      }

      const data = {
        producto_id: this.idProductVariante,
        color: this.color.toUpperCase(),
        talla: this.talla.toUpperCase(),
        stock: this.cantidad,
        estado: '1',
        codigo_color: this.codigo_color,
        precio: this.precioVariante,
      };

      const formData = new FormData();
      formData.append('producto_id', this.idProductVariante.toString());
      formData.append('color', this.color.toUpperCase());
      formData.append('talla', this.talla.toUpperCase());
      formData.append('stock', this.cantidad.toString());
      formData.append('estado', '1');
      formData.append('codigo_color', this.codigo_color);
      formData.append('precio', this.precioVariante.toString());
      formData.append(
        'imagen',
        this.imagenSeleccionada ? this.imagenSeleccionada : ''
      );

      this.variantesService.create(formData).subscribe(async (data) => {
        if (data && data.correctProcess) {
          this.alertasService.alertSuccess('Correcto', data.message);
          await this.cargarVariantes(this.idProductVariante);
        } else {
          this.alertasService.alertDanger('Error', data.message);
        }
      });
    }
  }

  async cargarVariantes(id: number) {
    await this.variantesService
      .getProduct(id)
      .subscribe((data: RListVariantes | any) => {
        if (data && data.correctProcess) {
          this.listaVariantes = data;
        }
      });
  }

  limpiarVariaente() {
    this.color = '';
    this.talla = '';
    this.cantidad = 0;
    this.precioVariante = 0;
    this.idVariante = 0;
    this.imagenSeleccionada = null;
  }

  // En tu componente TypeScript
  updateStock(newStock: any, variante: any): void {
    this.variantesService
      .update(variante, variante.id)
      .subscribe(async (data) => {
        if (data && data.correctProcess) {
          this.alertasService.alertSuccess('Correcto', data.message);
          await this.cargarVariantes(this.idProductVariante);
        } else {
          data &&
            data.message &&
            this.alertasService.alertDanger('Error', data.message);
        }
      });
  }

  handleStockChange(newStock: string, variante: any, tipo: string): void {
    // Envía el nuevo valor y la variante al observador

    let data = variante;

    if (tipo === 'stock') {
      data.stock = newStock;
    }

    if (tipo === 'precio') {
      data.precio = newStock;
    }

    if (tipo === 'talla') {
      data.talla = newStock;
    }

    this.updateStockSubject.next({ newStock, variante });
  }

  selectProducto() {
    this.cargarVariantes(this.idProductVariante);
  }

  eliminarvariante(id: number) {
    this.variantesService.delete(id).subscribe(async (data) => {
      if (data && data.correctProcess) {
        this.alertasService.alertSuccess('Correcto', data.message);
        await this.cargarVariantes(this.idProductVariante);
      } else {
        data &&
          data.message &&
          this.alertasService.alertDanger('Error', data.message);
      }
    });
  }
}
