import { AfterViewInit, Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css'],
})
export class HeaderComponent implements OnInit {
  ngOnInit(): void {
    this.loadScripts();
  }


  private loadScripts(): void {
    const scriptSources = [

      'assets/tema/assets/js/ui-toasts.js',
      'assets/tema/assets/js/main.js',
    ];

    scriptSources.forEach((source) => {
      const script = document.createElement('script');
      script.src = source;
      document.body.appendChild(script);
    });
  }
}
