import { Subject, debounceTime, distinctUntilChanged } from 'rxjs';
import { AlertasService } from './../../servicios/alertas/alertas.service';
import { VariantesService } from './../../servicios/variantes/variantes.service';
import { Component, OnInit } from '@angular/core';
import { AppConfig } from 'src/app/config/config';
import { Producto, RListaProductos } from 'src/app/interfaces/productos';
import { RListVariantes } from 'src/app/interfaces/variantes';
import { ProductosService } from 'src/app/servicios/productos/productos.service';

declare var $: any;

@Component({
  selector: 'app-productos',
  templateUrl: './productos.component.html',
  styleUrls: ['./productos.component.css'],
})
export class ProductosComponent {
  private updateStockSubject = new Subject<{
    newStock: string;
    variante: any;
  }>();

  nombre: string = '';
  categoria: number | string = '';
  descripcion: string = '';
  caracteristicas: string = '';
  precio: number = 0;
  estado: boolean = true;
  imagenSeleccionada: File | null = null;
  lista: RListaProductos | any;
  id: number = 0;
  url = AppConfig.Url;

  //VARIANTES
  color: string = '';
  codigo_color: string = '';
  talla: string = '';
  cantidad: number = 0;
  precioVariante: number = 0;
  idVariante: number = 0;
  estadoVariente: boolean = true;
  idProductVariante: number = 0;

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

  onImagenSeleccionada(event: any) {
    this.imagenSeleccionada = event.target.files[0] as File;
  }

  ngOnInit(): void {
    this.load();
  }

  load() {
    this.productosService.getAll().subscribe((data: RListaProductos | any) => {
      if (data && data.correctProcess) {
        this.lista = data;
      }
    });
  }

  crearCategoria() {
    if (this.id === 0) {
      if (!this.nombre || !this.imagenSeleccionada) {
        // Validar que se ingresen los datos necesarios
        return;
      }
    }

    const formData = new FormData();
    formData.append('categoria_id', this.categoria.toString());
    formData.append('marca_id', '1');
    formData.append('nombre', this.nombre);
    formData.append('descripcion', this.descripcion);
    formData.append('precio', this.precio.toString());
    formData.append('caracteristicas', this.caracteristicas);
    formData.append('estado', this.estado ? '1' : '0');
    formData.append(
      'imagen',
      this.imagenSeleccionada ? this.imagenSeleccionada : ''
    );

    if (this.id > 0) {
      this.productosService.update(formData, this.id).subscribe((data) => {
        if (data && data.correctProcess) {
          this.alertasService.alertSuccess('Correcto', data.message);
          this.categoria = '';
          this.descripcion = '';
          this.caracteristicas = '';
          this.precio = 0;
          this.nombre = '';
          this.estado = false;
          this.imagenSeleccionada = null;
          this.load();
          this.hideModal();
        } else {
          data &&
            data.message &&
            this.alertasService.alertDanger('Error', data.message);
        }
      });
    } else {
      this.productosService.create(formData).subscribe((data) => {
        if (data && data.correctProcess) {
          this.alertasService.alertSuccess('Correcto', data.message);
          this.categoria = '';
          this.descripcion = '';
          this.caracteristicas = '';
          this.precio = 0;
          this.nombre = '';
          this.estado = false;
          this.imagenSeleccionada = null;
          this.load();
          this.hideModal();
        } else {
          data &&
            data.message &&
            this.alertasService.alertDanger('Error', data.message);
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

  editar(cat: Producto) {
    this.categoria = cat.categoria_id;
    this.descripcion = cat.descripcion;
    this.caracteristicas = cat.caracteristicas;
    this.precio = parseFloat(cat.precio);
    this.nombre = cat.nombre;
    this.estado = cat.estado ? true : false;
    this.id = cat.id;
    this.openModal();
  }

  nuevo() {
    this.categoria = '';
    this.descripcion = '';
    this.caracteristicas = '';
    this.precio = 0;
    this.id = 0;
    this.nombre = '';
    this.estado = true;
    this.imagenSeleccionada = null;
    this.openModal();
  }

  update(cat: Producto) {
    this.nombre = cat.nombre;
    this.estado = !cat.estado.toString().includes('1') ? true : false;
    this.id = cat.id;
    this.categoria = cat.categoria_id;
    this.descripcion = cat.descripcion;
    this.caracteristicas = cat.caracteristicas;
    this.precio = parseFloat(cat.precio);
    this.crearCategoria();
  }

  openModalVariate() {
    $('#variantes').modal('show');
  }

  async variantes(p: Producto) {
    this.idProductVariante = p.id;

    await this.cargarVariantes(p.id);

    this.openModalVariate();
  }

  guardarVariante() {
    console.log(this.idProductVariante, 'idProductVariante');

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

      this.variantesService.create(data).subscribe(async (data) => {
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
}
