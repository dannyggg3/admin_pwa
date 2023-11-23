import { LoadingSpinnerService } from './../../servicios/loading-spinner.service';
import { AfterViewInit, Component, ViewChild, OnInit } from '@angular/core';
import {
  ApexAxisChartSeries,
  ApexChart,
  ChartComponent,
  ApexDataLabels,
  ApexPlotOptions,
  ApexYAxis,
  ApexTitleSubtitle,
  ApexXAxis,
  ApexFill,
} from 'ng-apexcharts';
import { IRTablero } from 'src/app/interfaces/tablero';
import { OrdenesService } from 'src/app/servicios/ordenes/ordenes.service';

export type ChartOptions = {
  series: ApexChart | any;
  chart: ApexChart | any;
  dataLabels: ApexDataLabels | any;
  plotOptions: ApexPlotOptions | any;
  yaxis: ApexYAxis | any;
  xaxis: ApexXAxis | any;
  fill: ApexFill | any;
  title: ApexTitleSubtitle | any;
};

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css'],
})
export class DashboardComponent implements AfterViewInit {
  mes: string = '';
  dia: string = '';
  anio: string = '';

  data: any[] = [];

  ventasDia = '0.0';
  canceladasDia = '0.0';
  pedidosDia = '0';

  @ViewChild('chart') chart: ChartComponent | undefined;
  public chartOptions: Partial<ChartOptions>;
  constructor(
    private orden: OrdenesService,
    private loading: LoadingSpinnerService
  ) {
    const fecha = new Date();
    this.mes = fecha.toLocaleString('default', { month: 'long' });
    this.dia = fecha.toLocaleString('default', { weekday: 'long' });
    this.anio = fecha.getFullYear().toString();
    this.chartOptions = {};
    this.cargarVentasMensuales();
  }

  ngAfterViewInit(): void {
    // Código para ejecutar después de que la vista del componente esté lista
    this.loadScripts();
  }

  public cargarVentasMensuales() {
    this.loading.show();
    this.orden.reportes().subscribe((data: IRTablero) => {
      this.loading.hide();
      const r = data;
      if (r && r.correctProcess) {
        this.ventasDia = parseFloat(r.data.totalVentasDia.toString()).toFixed(
          2
        );

        this.canceladasDia = parseFloat(
          r.data.totalVentasCanceladas.toString()
        ).toFixed(2);
        this.pedidosDia = parseFloat(r.data.totalPedidosDia.toString()).toFixed(
          2
        );

        let meses = [];

        meses.push(parseFloat(r.data.totalVentasEnero.toString()).toFixed(2));
        meses.push(parseFloat(r.data.totalVentasFebrero.toString()).toFixed(2));
        meses.push(parseFloat(r.data.totalVentasMarzo.toString()).toFixed(2));
        meses.push(parseFloat(r.data.totalVentasAbril.toString()).toFixed(2));
        meses.push(parseFloat(r.data.totalVentasMayo.toString()).toFixed(2));
        meses.push(parseFloat(r.data.totalVentasJunio.toString()).toFixed(2));
        meses.push(parseFloat(r.data.totalVentasJulio.toString()).toFixed(2));
        meses.push(parseFloat(r.data.totalVentasAgosto.toString()).toFixed(2));
        meses.push(
          parseFloat(r.data.totalVentasSeptiembre.toString()).toFixed(2)
        );
        meses.push(parseFloat(r.data.totalVentasOctubre.toString()).toFixed(2));
        meses.push(
          parseFloat(r.data.totalVentasNoviembre.toString()).toFixed(2)
        );
        meses.push(
          parseFloat(r.data.totalVentasDiciembre.toString()).toFixed(2)
        );

        this.chartOptions = {
          series: [
            {
              name: 'Ventas',
              data: meses,
            },
          ],
          chart: {
            height: 350,
            type: 'bar',
          },
          plotOptions: {
            bar: {
              dataLabels: {
                position: 'top', // top, center, bottom
              },
            },
          },
          dataLabels: {
            enabled: true,
            formatter: function (val: string) {
              return '$' + val;
            },
            offsetY: -20,
            style: {
              fontSize: '12px',
              colors: ['#304758'],
            },
          },

          xaxis: {
            categories: [
              'Enero',
              'Febebro',
              'Marzo',
              'Abril',
              'Mayo',
              'Junio',
              'Julio',
              'Agosto',
              'Septiembre',
              'Octubre',
              'Noviembre',
              'Diciembre',
            ],
            position: 'top',
            labels: {
              offsetY: -18,
            },
            axisBorder: {
              show: false,
            },
            axisTicks: {
              show: false,
            },
            crosshairs: {
              fill: {
                type: 'gradient',
                gradient: {
                  colorFrom: '#D8E3F0',
                  colorTo: '#BED1E6',
                  stops: [0, 100],
                  opacityFrom: 0.4,
                  opacityTo: 0.5,
                },
              },
            },
            tooltip: {
              enabled: true,
              offsetY: -35,
            },
          },
          fill: {
            type: 'gradient',
            gradient: {
              shade: 'light',
              type: 'horizontal',
              shadeIntensity: 0.25,
              gradientToColors: undefined,
              inverseColors: true,
              opacityFrom: 1,
              opacityTo: 1,
              stops: [50, 0, 100, 100],
            },
          },
          yaxis: {
            axisBorder: {
              show: false,
            },
            axisTicks: {
              show: false,
            },
            labels: {
              show: false,
              formatter: function (val: any) {
                return '$' + val;
              },
            },
          },
          title: {
            text: 'Ventas mensuales, ' + this.anio,
            floating: 0,
            offsetY: 320,
            align: 'center',
            style: {
              color: '#444',
            },
          },
        };
      }
    });
  }

  private loadScripts(): void {
    const scriptSources = [''];

    scriptSources.forEach((source) => {
      const script = document.createElement('script');
      script.src = source;
      document.body.appendChild(script);
    });
  }
}
