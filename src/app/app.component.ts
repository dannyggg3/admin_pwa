import { AfterViewInit, Component } from '@angular/core';
import { NavigationStart, Router } from '@angular/router';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],
})
export class AppComponent {
  title = 'pwa-admin';

  esPaginaDeLogin: boolean = false;

  constructor(private router: Router) {
    router.events.subscribe((event) => {
      if (event instanceof NavigationStart) {
        // Verifica si la ruta actual es la página de inicio de sesión (login)
        this.esPaginaDeLogin = event.url === '/login'; // Ajusta la ruta según tu configuración
      }
    });
  }
}
