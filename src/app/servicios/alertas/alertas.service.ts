import { Injectable } from '@angular/core';
import { ToastEvokeService } from '@costlydeveloper/ngx-awesome-popup';

@Injectable({
  providedIn: 'root',
})
export class AlertasService {
  constructor(private toastEvokeService: ToastEvokeService) {}

  alertSuccess(titulo: string, mensaje: string) {
    // evoke it anywhere, no need to unsubscribe, it has an auto unsubscribe.
    // Type SUCCESS
    this.toastEvokeService.success(titulo, mensaje).subscribe();
  }

  alertInfo(titulo: string, mensaje: string) {
    this.toastEvokeService.info(titulo, mensaje).subscribe();
  }

  alertWarning(titulo: string, mensaje: string) {
    this.toastEvokeService.warning(titulo, mensaje).subscribe();
  }

  alertDanger(titulo: string, mensaje: string) {
    this.toastEvokeService.danger(titulo, mensaje).subscribe();
  }
}
