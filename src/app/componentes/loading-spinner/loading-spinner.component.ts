import { Component } from '@angular/core';
import { LoadingSpinnerService } from 'src/app/servicios/loading-spinner.service';

@Component({
  selector: 'app-loading-spinner',
  templateUrl: './loading-spinner.component.html',
  styleUrls: ['./loading-spinner.component.css'],
})
export class LoadingSpinnerComponent {
  isLoading = this.spinnerService.isLoading;

  constructor(private spinnerService: LoadingSpinnerService) {}
}
