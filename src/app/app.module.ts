import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { LoginComponent } from './pages/login/login.component';
import { DashboardComponent } from './pages/dashboard/dashboard.component';
import { FormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { HeaderComponent } from './componentes/header/header.component';
import { FooterComponent } from './componentes/footer/footer.component';
import { CategoriasComponent } from './pages/categorias/categorias.component';
import { BannersComponent } from './pages/banners/banners.component';
import { SlidersComponent } from './pages/sliders/sliders.component';
import { ProductosComponent } from './pages/productos/productos.component';
import { SimpleNotificationsModule } from 'angular2-notifications';
// Import from library
import {
  NgxAwesomePopupModule,
  DialogConfigModule,
  ConfirmBoxConfigModule,
  ToastNotificationConfigModule,
} from '@costlydeveloper/ngx-awesome-popup';
import { CalcularStockPipe } from './pipes/calcular-stock.pipe';
import { ClientesComponent } from './pages/clientes/clientes.component';
import { DireccionesComponent } from './pages/direcciones/direcciones.component';
import { DatosfacturacionComponent } from './pages/datosfacturacion/datosfacturacion.component';
import { EmpresaComponent } from './pages/empresa/empresa.component';
import { VariantesComponent } from './pages/variantes/variantes.component';
import { QuillModule } from 'ngx-quill';
import { NosotrosComponent } from './pages/nosotros/nosotros.component';
import { LoadingSpinnerComponent } from './componentes/loading-spinner/loading-spinner.component';
import { OrdenesComponent } from './pages/ordenes/ordenes.component';
import { NgApexchartsModule } from 'ng-apexcharts';
import { SweetAlert2Module } from '@sweetalert2/ngx-sweetalert2';

@NgModule({
  declarations: [
    AppComponent,
    LoginComponent,
    DashboardComponent,
    HeaderComponent,
    FooterComponent,
    CategoriasComponent,
    BannersComponent,
    SlidersComponent,
    ProductosComponent,
    CalcularStockPipe,
    ClientesComponent,
    DireccionesComponent,
    DatosfacturacionComponent,
    EmpresaComponent,
    VariantesComponent,
    NosotrosComponent,
    LoadingSpinnerComponent,
    OrdenesComponent,
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule,
    HttpClientModule,
    SimpleNotificationsModule.forRoot(),
    NgxAwesomePopupModule.forRoot(), // Essential, mandatory main module.
    DialogConfigModule.forRoot(), // Needed for instantiating dynamic components.
    ConfirmBoxConfigModule.forRoot(), // Needed for instantiating confirm boxes.
    ToastNotificationConfigModule.forRoot(), // Needed for instantiating toast notifications.
    QuillModule.forRoot(),
    NgApexchartsModule,
    SweetAlert2Module.forRoot(),
  ],
  providers: [],
  bootstrap: [AppComponent],
})
export class AppModule {}
