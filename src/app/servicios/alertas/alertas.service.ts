import { Injectable } from '@angular/core';

import { NotificationsService } from 'angular2-notifications';
import Swal from 'sweetalert2';

@Injectable({
  providedIn: 'root',
})
export class AlertasService {
  constructor(private toastr: NotificationsService) {}

  alertSuccess(titulo: string, mensaje: string) {
    // evoke it anywhere, no need to unsubscribe, it has an auto unsubscribe.
    // Type SUCCESS
    this.toastr.success(titulo, mensaje);
  }

  alertInfo(titulo: string, mensaje: string) {
    this.toastr.info(titulo, mensaje);
  }

  alertWarning(titulo: string, mensaje: string) {
    this.toastr.warn(titulo, mensaje);
  }

  alertDanger(titulo: string, mensaje: string) {
    this.toastr.error(titulo, mensaje);
  }

  showAlertConfirm(titulo: string, mensaje: string) {
    //alerta con import Swal from 'sweetalert2';
    return Swal.fire({
      title: titulo,
      text: mensaje,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Si',
      cancelButtonText: 'No',
    });
  }
}
