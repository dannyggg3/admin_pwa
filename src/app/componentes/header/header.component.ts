import { AfterViewInit, Component } from '@angular/core';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css'],
})
export class HeaderComponent implements AfterViewInit {
  ngAfterViewInit(): void {
    // Código para ejecutar después de que la vista del componente esté lista
    this.loadScripts();
  }

  private loadScripts(): void {
    const scriptSources = [
      'assets/tema/assets/vendor/js/menu.js',
      'assets/tema/assets/js/main.js',
      'assets/tema/assets/js/ui-toasts.js',
    ];

    scriptSources.forEach((source) => {
      const script = document.createElement('script');
      script.src = source;
      document.body.appendChild(script);
    });
  }
}
