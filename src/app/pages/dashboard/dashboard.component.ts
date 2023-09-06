import { AfterViewInit, Component } from '@angular/core';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements AfterViewInit {


  ngAfterViewInit(): void {
    // Código para ejecutar después de que la vista del componente esté lista
    this.loadScripts();
  }

  private loadScripts(): void {
    const scriptSources = [



      "assets/theme/zeta/assets/js/scrollbar/simplebar.js",
      "assets/theme/zeta/assets/js/scrollbar/custom.js",
      "assets/theme/zeta/assets/js/config.js",
      "assets/theme/zeta/assets/js/sidebar-menu.js",
      "assets/theme/zeta/assets/js/chart/knob/knob.min.js",
      "assets/theme/zeta/assets/js/chart/knob/knob-chart.js",
      "assets/theme/zeta/assets/js/chart/apex-chart/apex-chart.js",
      "assets/theme/zeta/assets/js/chart/apex-chart/stock-prices.js",

      "assets/theme/zeta/assets/js/dashboard/default.js",

      "assets/theme/zeta/assets/js/datepicker/date-picker/datepicker.js",
      "assets/theme/zeta/assets/js/datepicker/date-picker/datepicker.en.js",
      "assets/theme/zeta/assets/js/datepicker/date-picker/datepicker.custom.js",
      "assets/theme/zeta/assets/js/photoswipe/photoswipe.min.js",
      "assets/theme/zeta/assets/js/photoswipe/photoswipe-ui-default.min.js",
      "assets/theme/zeta/assets/js/photoswipe/photoswipe.js",
      "assets/theme/zeta/assets/js/typeahead/handlebars.js",
      "assets/theme/zeta/assets/js/typeahead/typeahead.bundle.js",
      "assets/theme/zeta/assets/js/typeahead/typeahead.custom.js",
      "assets/theme/zeta/assets/js/typeahead-search/handlebars.js",
      "assets/theme/zeta/assets/js/typeahead-search/typeahead-custom.js",
      "assets/theme/zeta/assets/js/height-equal.js",
      "assets/theme/zeta/assets/js/script.js",
      "assets/theme/zeta/assets/js/theme-customizer/customizer.js",
    ];

    scriptSources.forEach((source) => {
      const script = document.createElement('script');
      script.src = source;
      document.body.appendChild(script);
    });
  }

}
