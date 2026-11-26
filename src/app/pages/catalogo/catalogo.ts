import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { DbService } from '../../services/db';
import { Producto } from '../../models/producto';
import { TarjetaProducto } from '../../components/tarjeta-producto/tarjeta-producto';

@Component({
  selector: 'app-catalogo',
  imports: [CommonModule, FormsModule, TarjetaProducto], // Importamos el hijo
  templateUrl: './catalogo.html',
  styleUrl: './catalogo.css'
})
export class Catalogo implements OnInit {
  private db = inject(DbService);
  private router = inject(Router);
  
  productos: Producto[] = [];
  textoBusqueda: string = '';
  categoriaSeleccionada: string = 'Todas';

  async ngOnInit() {
    this.productos = await this.db.productos.toArray();
  }

  get productosFiltrados() {
    return this.productos.filter(p => {
      const coincideTexto = p.nombre.toLowerCase().includes(this.textoBusqueda.toLowerCase());
      const coincideCategoria = this.categoriaSeleccionada === 'Todas' || p.categoria === this.categoriaSeleccionada;
      return coincideTexto && coincideCategoria;
    });
  }

  // Esta es la acción que recibe del componente hijo (Output)
  irANuevoPedido(producto: Producto) {
    // Navegamos a nuevo pedido enviando el ID como parámetro por la URL
    this.router.navigate(['/nuevo-pedido'], { queryParams: { prodId: producto.id } });
  }
}