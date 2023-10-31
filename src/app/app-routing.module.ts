import { CategoriasComponent } from './pages/categorias/categorias.component';
import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LoginComponent } from './pages/login/login.component';
import { DashboardComponent } from './pages/dashboard/dashboard.component';
import { BannersComponent } from './pages/banners/banners.component';
import { SlidersComponent } from './pages/sliders/sliders.component';
import { ProductosComponent } from './pages/productos/productos.component';
import { ClientesComponent } from './pages/clientes/clientes.component';
import { DireccionesComponent } from './pages/direcciones/direcciones.component';
import { DatosfacturacionComponent } from './pages/datosfacturacion/datosfacturacion.component';
import { EmpresaComponent } from './pages/empresa/empresa.component';
import { VariantesComponent } from './pages/variantes/variantes.component';
import { NosotrosComponent } from './pages/nosotros/nosotros.component';
import { OrdenesComponent } from './pages/ordenes/ordenes.component';

const routes: Routes = [
  {
    path: 'inicio',
    component: DashboardComponent,
    children: [],
  },

  { path: 'login', component: LoginComponent },
  { path: 'categorias', component: CategoriasComponent },
  { path: 'banners', component: BannersComponent },
  { path: 'sliders', component: SlidersComponent },
  { path: 'productos', component: ProductosComponent },
  { path: 'clientes', component: ClientesComponent },
  { path: 'direcciones', component: DireccionesComponent },
  { path: 'datos-facturacion', component: DatosfacturacionComponent },
  { path: 'empresa', component: EmpresaComponent },
  { path: 'variantes', component: VariantesComponent },
  { path: 'nosotros', component: NosotrosComponent },
  { path: 'ordenes', component: OrdenesComponent },
  { path: '', redirectTo: '/login', pathMatch: 'full' },
  // Otras rutas aquí
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
