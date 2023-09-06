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

   ''
    ];

    scriptSources.forEach((source) => {
      const script = document.createElement('script');
      script.src = source;
      document.body.appendChild(script);
    });
  }

}
