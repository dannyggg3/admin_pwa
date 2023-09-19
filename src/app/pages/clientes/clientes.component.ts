import { ClientesService } from './../../servicios/clientes/clientes.service';
import { Component, OnInit } from '@angular/core';
import { AppConfig } from 'src/app/config/config';
import { RListClientes, ListClientes } from 'src/app/interfaces/clientes';
import { AlertasService } from 'src/app/servicios/alertas/alertas.service';

declare var $: any;

@Component({
  selector: 'app-clientes',
  templateUrl: './clientes.component.html',
  styleUrls: ['./clientes.component.css'],
})
export class ClientesComponent {
  estado: boolean = true;
  lista: RListClientes | any;
  id: number = 0;
  usuario_id: number = 0;
  documento: string = '';
  nombre: string = '';
  direccion: string = '';
  telefono: string = '';
  tipo_documento_id: string = '1';

  url = AppConfig.Url;

  email: string = '';
  password: string = '';

  constructor(private ClientesService: ClientesService,private alertasService:AlertasService) {}



  ngOnInit(): void {
    this.load();
  }

  load() {
    this.ClientesService.getClientes().subscribe(
      (data: RListClientes | any) => {
        if (data && data.correctProcess) {
          this.lista = data;
        }
      }
    );
  }

  crearCategoria() {


    if (this.id === 0) {
      if (!this.nombre ) {
        // Validar que se ingresen los datos necesarios
        return;
      }
    }



  const data = {
    usuario_id:this.usuario_id,
    documento:this.documento,
    nombre:this.nombre,
    direccion:this.direccion,
    telefono:this.telefono,
    estado:this.estado?'1':'0',
    tipo_documento_id:this.tipo_documento_id,
    email:this.email,
    password:this.password
  }


    if (this.id > 0) {


      this.ClientesService.update(data, this.id).subscribe((data) => {

        if (data && data.correctProcess) {
          this.alertasService.alertSuccess('Correcto', data.message);
          this.limpiar();
          this.load();
          this.hideModal();
        }else{
          if(data && data.message){
            this.alertasService.alertDanger('Error', data.message);
          }


        }
      }
      )



    } else {
      this.ClientesService.create(data).subscribe((data) => {
        if (data && data.correctProcess) {
          this.alertasService.alertSuccess('Correcto', data.message);
          this.limpiar();
          this.load();
          this.hideModal();
        }else{
          if(data && data.message){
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

  editar(cat: ListClientes) {
    this.nombre = cat.nombre;
    this.estado = cat.estado ? true : false;
    this.id = cat.id;
    this.telefono = cat.telefono;
    this.documento = cat.documento;
    this.direccion = cat.direccion;
    this.tipo_documento_id = cat.tipo_documento_id.toString();
    this.usuario_id = cat.usuario_id;
    this.email=cat.usuario.email;
    this.openModal();
  }

  nuevo() {
    this.id = 0;
    this.nombre = '';
    this.documento = '';
    this.direccion = '';
    this.telefono = '';
    this.tipo_documento_id = '1';
    this.estado = true;
    this.email='';
    this.password='';
    this.openModal();
  }

  limpiar(){
    this.id = 0;
    this.nombre = '';
    this.documento = '';
    this.direccion = '';
    this.telefono = '';
    this.tipo_documento_id = '1';
    this.estado = true;
    this.email='';
    this.password='';
  }

  update(cat: ListClientes) {
    this.nombre = cat.nombre;
    this.estado = !cat.estado.toString().includes('1') ? true : false;
    this.id = cat.id;
    this.telefono = cat.telefono;
    this.documento = cat.documento;
    this.direccion = cat.direccion;
    this.tipo_documento_id = cat.tipo_documento_id.toString();
    this.usuario_id = cat.usuario_id;
    this.email=cat.usuario.email;
    this.crearCategoria();
  }
}
