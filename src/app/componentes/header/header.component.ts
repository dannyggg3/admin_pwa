import { AfterViewInit, Component } from '@angular/core';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css']
})
export class HeaderComponent implements AfterViewInit {

  ngAfterViewInit(): void {
    // Código para ejecutar después de que la vista del componente esté lista
    this.loadScripts();
  }



  private loadScripts(): void {
    const scriptSources = [



      "assets/theme/zeta/assets/js/jquery-3.5.1.min.js",
      "assets/theme/zeta/assets/js/scrollbar/simplebar.js",
      "assets/theme/zeta/assets/js/bootstrap/bootstrap.bundle.min.js",
      "assets/theme/zeta/assets/js/icons/feather-icon/feather.min.js",
      "assets/theme/zeta/assets/js/notify/bootstrap-notify.min.js",


            "assets/theme/zeta/assets/js/config.js",

            "assets/theme/zeta/assets/js/script.js",
            "assets/theme/zeta/assets/js/theme-customizer/customizer.js",

            "assets/theme/zeta/assets/js/notify/index.js",
            "assets/theme/zeta/assets/js/sidebar-menu.js",
    ];

    scriptSources.forEach((source) => {
      const script = document.createElement('script');
      script.src = source;
      document.body.appendChild(script);
    });
  }

}
