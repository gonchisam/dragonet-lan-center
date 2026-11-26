import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router'; // Junté los imports del router aquí
import { DbService } from '../../services/db';
import { Producto } from '../../models/producto';
import { Pedido, ItemPedido } from '../../models/pedido';

@Component({
  selector: 'app-nuevo-pedido',
  imports: [CommonModule, FormsModule],
  templateUrl: './nuevo-pedido.html',
  styleUrl: './nuevo-pedido.css'
})
export class NuevoPedido implements OnInit {
  private db = inject(DbService);
  private router = inject(Router);
  private route = inject(ActivatedRoute); // <-- AGREGADO AQUÍ

  productos: Producto[] = [];
  carrito: ItemPedido[] = [];
  
  // Variables para el formulario
  productoSeleccionadoId: number | null = null;
  cantidad: number = 1;
  mensajeError: string = '';

  async ngOnInit() {
    // Cargamos los productos
    this.productos = await this.db.productos.toArray();

    // Lógica para recibir el producto desde el Catálogo
    this.route.queryParams.subscribe(params => {
      const prodId = params['prodId'];
      if (prodId) {
        this.productoSeleccionadoId = Number(prodId);
      }
    });
  }

  get totalPedido(): number {
    return this.carrito.reduce((sum, item) => sum + item.subtotal, 0);
  }

  agregarAlCarrito() {
    this.mensajeError = '';
    
    // Validaciones
    if (!this.productoSeleccionadoId) {
      this.mensajeError = 'Por favor, selecciona un producto.';
      return;
    }
    if (this.cantidad <= 0) {
      this.mensajeError = 'La cantidad debe ser mayor a cero.';
      return;
    }

    const producto = this.productos.find(p => p.id === Number(this.productoSeleccionadoId));
    
    if (!producto) return;

    // REGLA DEL NEGOCIO: No pedir más de lo que hay en stock
    if (this.cantidad > producto.stock) {
      this.mensajeError = `Solo hay ${producto.stock} unidades de ${producto.nombre} en stock.`;
      return;
    }

    // Verificar si ya está en el carrito
    const itemExistente = this.carrito.find(item => item.producto.id === producto.id);

    if (itemExistente) {
      // Si ya está, validamos que la suma no supere el stock
      if ((itemExistente.cantidad + this.cantidad) > producto.stock) {
        this.mensajeError = `No puedes agregar más. Ya tienes ${itemExistente.cantidad} en el pedido y el stock es ${producto.stock}.`;
        return;
      }
      itemExistente.cantidad += Number(this.cantidad);
      itemExistente.subtotal = itemExistente.cantidad * producto.precio;
    } else {
      // Si es nuevo, lo agregamos
      this.carrito.push({
        producto: producto,
        cantidad: Number(this.cantidad),
        subtotal: Number(this.cantidad) * producto.precio
      });
    }

    // Limpiamos el formulario
    this.productoSeleccionadoId = null;
    this.cantidad = 1;
  }

  eliminarDelCarrito(index: number) {
    this.carrito.splice(index, 1);
  }

  async registrarPedido() {
    if (this.carrito.length === 0) {
      this.mensajeError = 'El carrito está vacío.';
      return;
    }

    // 1. Creamos el pedido
    const nuevoPedido: Pedido = {
      fecha: new Date(),
      items: this.carrito,
      total: this.totalPedido,
      estado: 'Pendiente'
    };

    try {
      // 2. Guardamos el pedido en IndexedDB
      await this.db.pedidos.add(nuevoPedido);

      // 3. REGLA: Descontar el stock de los productos
      for (const item of this.carrito) {
        if (item.producto.id) {
          const prodDB = await this.db.productos.get(item.producto.id);
          if (prodDB) {
            prodDB.stock -= item.cantidad;
            await this.db.productos.update(item.producto.id, { stock: prodDB.stock });
          }
        }
      }

      // 4. Redirigimos al historial
      this.router.navigate(['/historial']);

    } catch (error) {
      console.error(error);
      this.mensajeError = 'Ocurrió un error al guardar el pedido.';
    }
  }
}