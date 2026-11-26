import { Component, input, output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Producto } from '../../models/producto';

@Component({
  selector: 'app-tarjeta-producto',
  imports: [CommonModule],
  templateUrl: './tarjeta-producto.html',
  styleUrl: './tarjeta-producto.css'
})
export class TarjetaProducto {
  // Recibimos el producto del padre (Catálogo)
  producto = input.required<Producto>();
  
  // Emitimos un evento al padre cuando se hace clic en el botón
  agregar = output<Producto>();
}