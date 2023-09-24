import { ListBanners, RListBanners } from './../../interfaces/banners';
import { Component, OnInit } from '@angular/core';
import { AppConfig } from 'src/app/config/config';

import { BannersService } from 'src/app/servicios/banners/banners.service';

declare var $: any;

@Component({
  selector: 'app-banners',
  templateUrl: './banners.component.html',
  styleUrls: ['./banners.component.css'],
})
export class BannersComponent implements OnInit {
  titulo: string = '';
  estado: boolean = true;
  imagenSeleccionada: File | null = null;
  lista: RListBanners | any;
  id: number = 0;
  url = AppConfig.Url;

  oferta: string = '';
  descripcion: string = '';
  link: string = '';

  constructor(private bannersService: BannersService) {}

  onImagenSeleccionada(event: any) {
    this.imagenSeleccionada = event.target.files[0] as File;
  }

  ngOnInit(): void {
    this.load();
  }

  load() {
    this.bannersService
      .getCategorias()
      .subscribe((data: RListBanners | any) => {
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
    formData.append('oferta', this.oferta);
    formData.append('descripcion', this.descripcion);
    formData.append('link', this.link);
    formData.append('estado', this.estado ? '1' : '0');
    formData.append(
      'imagen',
      this.imagenSeleccionada ? this.imagenSeleccionada : ''
    );

    if (this.id > 0) {
      this.bannersService.update(formData, this.id).subscribe((data) => {
        console.log(data);

        if (data && data.correctProcess) {
          this.titulo = '';
          this.estado = false;
          this.imagenSeleccionada = null;
          this.load();
          this.hideModal();
        }
      });
    } else {
      this.bannersService.create(formData).subscribe((data) => {
        console.log(data);

        if (data && data.correctProcess) {
          this.titulo = '';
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

  editar(cat: ListBanners) {
    this.titulo = cat.titulo;
    this.oferta = cat.oferta;
    this.descripcion = cat.descripcion;
    this.link = cat.link;
    this.estado = cat.estado ? true : false;
    this.id = cat.id;
    this.openModal();
  }

  nuevo() {
    this.id = 0;
    this.titulo = '';
    this.estado = true;
    this.imagenSeleccionada = null;
    this.oferta = '';
    this.descripcion = '';
    this.link = '';

    this.openModal();
  }

  update(cat: ListBanners) {
    this.titulo = cat.titulo;
    this.oferta = cat.oferta;
    this.descripcion = cat.descripcion;
    this.link = cat.link;
    this.estado = !cat.estado.toString().includes('1') ? true : false;
    this.id = cat.id;
    this.crearCategoria();
  }
}
