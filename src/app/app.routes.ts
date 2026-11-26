import { Routes } from '@angular/router';
import { Catalogo } from './pages/catalogo/catalogo'; 
import { NuevoPedido } from './pages/nuevo-pedido/nuevo-pedido';
import { Historial } from './pages/historial/historial';
import { DetallePedido } from './pages/detalle-pedido/detalle-pedido';

export const routes: Routes = [
  { path: '', redirectTo: 'catalogo', pathMatch: 'full' },
  { path: 'catalogo', component: Catalogo }, // <-- Quitamos "Component" aquí
  { path: 'nuevo-pedido', component: NuevoPedido },
  { path: 'historial', component: Historial },
  { path: 'pedidos/:id', component: DetallePedido },
  { path: '**', redirectTo: 'catalogo' }
];