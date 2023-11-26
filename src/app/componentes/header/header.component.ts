import { AfterViewInit, Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css'],
})
export class HeaderComponent implements OnInit {
  ngOnInit(): void {}

  //ejecutar desdepues de cargar la vista
  ngAfterViewInit(): void {
    //despues de 5 segundos de cargar la vista
    setTimeout(() => {
      this.loadScripts();
    }, 2000);
  }

  private loadScripts(): void {
    const scriptSources = ['assets/tema/assets/js/main.js'];

    scriptSources.forEach((source) => {
      const script = document.createElement('script');
      script.src = source;
      document.body.appendChild(script);
    });
  }

  salir() {
    localStorage.clear();
    window.location.href = '/login';
  }
}
