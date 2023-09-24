import { Component, OnInit } from '@angular/core';
import { AppConfig } from 'src/app/config/config';
import { ListCategorias, RListCategorias } from 'src/app/interfaces/categorias';
import { CategoriasService } from 'src/app/servicios/categorias/categorias.service';

declare var $: any;

@Component({
  selector: 'app-categorias',
  templateUrl: './categorias.component.html',
  styleUrls: ['./categorias.component.css'],
})
export class CategoriasComponent implements OnInit {
  nombre: string = '';
  estado: boolean = true;
  imagenSeleccionada: File | null = null;
  lista: RListCategorias | any;
  id: number = 0;
  url = AppConfig.Url;
  padre: number = 0;

  constructor(private categoriasService: CategoriasService) {}

  onImagenSeleccionada(event: any) {
    this.imagenSeleccionada = event.target.files[0] as File;
  }

  ngOnInit(): void {
    this.load();
  }

  load() {
    this.categoriasService
      .getCategorias()
      .subscribe((data: RListCategorias | any) => {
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
    formData.append('nombre', this.nombre);
    formData.append('padre', this.padre.toString());
    formData.append('estado', this.estado ? '1' : '0');
    formData.append(
      'imagen',
      this.imagenSeleccionada ? this.imagenSeleccionada : ''
    );

    if (this.id > 0) {
      this.categoriasService.update(formData, this.id).subscribe((data) => {
        console.log(data);

        if (data && data.correctProcess) {
          this.nombre = '';
          this.estado = false;
          this.imagenSeleccionada = null;
          this.load();
          this.hideModal();
        }
      });
    } else {
      this.categoriasService.create(formData).subscribe((data) => {
        console.log(data);

        if (data && data.correctProcess) {
          this.nombre = '';
          this.estado = false;
          this.imagenSeleccionada = null;
          this.load();
          this.hideModal();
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

  editar(cat: ListCategorias) {
    this.nombre = cat.nombre;
    this.padre = cat.padre ? cat.padre.id : 0;
    this.estado = cat.estado ? true : false;
    this.id = cat.id;
    this.openModal();
  }

  nuevo() {
    this.id = 0;
    this.nombre = '';
    this.padre = 0;
    this.estado = true;
    this.imagenSeleccionada = null;
    this.openModal();
  }

  update(cat: ListCategorias) {
    this.nombre = cat.nombre;
    this.padre = cat.padre ? cat.padre.id : 0;
    this.estado = !cat.estado.toString().includes('1') ? true : false;
    this.id = cat.id;
    this.crearCategoria();
  }
}
