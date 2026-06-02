import { Routes } from '@angular/router';
import { LoginComponent } from './components/auth/login.component';
import { HomeComponent } from './components/auth/home.component';
import { InventarioListComponent } from './components/inventario/inventario-list.component';
import { InventarioFormComponent } from './components/inventario/inventario-form.component';
import { ComprasListComponent } from './components/compras/compras-list.component';
import { CompraFormComponent } from './components/compras/compra-form.component';
import { VentasListComponent } from './components/ventas/ventas-list-component';
import { VentaFormComponent } from './components/ventas/venta-form.component';
import { NavbarComponent } from './components/layout/navbar.component';
import { authGuard } from './guards/auth.guard';
import { loginGuard } from './guards/login.guard';

export const routes: Routes = [
  { path: 'login', component: LoginComponent, canActivate: [loginGuard] },
  {
    path: '',
    component: NavbarComponent,
    canActivate: [authGuard],
    children: [
      { path: 'home', component: HomeComponent },
      { path: 'inventario', component: InventarioListComponent },
      { path: 'inventario/crear', component: InventarioFormComponent },
      { path: 'inventario/editar/:id', component: InventarioFormComponent },
      { path: 'compras', component: ComprasListComponent },
      { path: 'compras/crear', component: CompraFormComponent },
      { path: 'compras/editar/:id', component: CompraFormComponent },
      { path: 'ventas', component: VentasListComponent },
      { path: 'ventas/crear', component: VentaFormComponent },
      { path: 'ventas/editar/:id', component: VentaFormComponent },
      { path: '', component: HomeComponent }
    ]
  },
  { path: '**', redirectTo: '/login' }
];
