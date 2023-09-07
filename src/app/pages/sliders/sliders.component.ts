import { Component, OnInit } from '@angular/core';
import { AppConfig } from 'src/app/config/config';
import { ListSliders, RListSliders } from 'src/app/interfaces/sliders';
import { SlidersService } from 'src/app/servicios/sliders/sliders.service';

declare var $: any;

@Component({
  selector: 'app-sliders',
  templateUrl: './sliders.component.html',
  styleUrls: ['./sliders.component.css'],
})
export class SlidersComponent implements OnInit {
  titulo: string = '';
  estado: boolean = true;
  descripcion: string = '';
  imagenSeleccionada: File | null = null;
  lista: RListSliders | any;
  id: number = 0;
  url = AppConfig.Url;

  constructor(private slidersService: SlidersService) {}

  onImagenSeleccionada(event: any) {
    this.imagenSeleccionada = event.target.files[0] as File;
  }

  ngOnInit(): void {
    this.load();
  }

  load() {
    this.slidersService.getAll().subscribe((data: RListSliders | any) => {
      if (data && data.correctProcess) {
        this.lista = data;
      }
    });
  }

  crearCategoria() {
    if (this.id === 0) {
      if (!this.titulo || !this.imagenSeleccionada) {
        // Validar que se ingresen los datos necesarios
        return;
      }
    }

    const formData = new FormData();
    formData.append('titulo', this.titulo);
    formData.append('descripcion', this.descripcion);
    formData.append('estado', this.estado ? '1' : '0');
    formData.append(
      'imagen',
      this.imagenSeleccionada ? this.imagenSeleccionada : ''
    );

    if (this.id > 0) {
      this.slidersService.update(formData, this.id).subscribe((data) => {
        console.log(data);

        if (data && data.correctProcess) {
          this.titulo = '';
          this.descripcion = '';
          this.estado = false;
          this.imagenSeleccionada = null;
          this.load();
          this.hideModal();
        }
      });
    } else {
      this.slidersService.create(formData).subscribe((data) => {
        console.log(data);

        if (data && data.correctProcess) {
          this.titulo = '';
          this.descripcion = '';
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

  editar(cat: ListSliders) {
    this.titulo = cat.titulo;
    this.descripcion = cat.descripcion;
    this.estado = cat.estado ? true : false;
    this.id = cat.id;
    this.openModal();
  }

  nuevo() {
    this.id = 0;
    this.titulo = '';
    this.descripcion = '';
    this.estado = true;
    this.imagenSeleccionada = null;
    this.openModal();
  }

  update(cat: ListSliders) {
    this.titulo = cat.titulo;
    this.descripcion = cat.descripcion;
    this.estado = !cat.estado.toString().includes('1') ? true : false;
    this.id = cat.id;
    this.crearCategoria();
  }
}
