import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { DbService } from '../../services/db';
import { Pedido } from '../../models/pedido';

@Component({
  selector: 'app-detalle-pedido',
  imports: [CommonModule, RouterLink],
  templateUrl: './detalle-pedido.html',
  styleUrl: './detalle-pedido.css'
})
export class DetallePedido implements OnInit {
  private db = inject(DbService);
  private route = inject(ActivatedRoute);
  private router = inject(Router);

  pedido: Pedido | null = null;
  cargando: boolean = true;

  async ngOnInit() {
    // Leemos el ID de la URL
    const idParam = this.route.snapshot.paramMap.get('id');
    if (idParam) {
      const id = Number(idParam);
      const data = await this.db.pedidos.get(id);
      this.pedido = data || null;
      this.cargando = false;
    }
  }

  // Lógica para cancelar y devolver stock
  async cancelarPedido() {
    if (!this.pedido || !this.pedido.id) return;

    if (confirm('¿Estás seguro de cancelar este pedido? El stock será devuelto.')) {
      // 1. Cambiar estado
      await this.db.pedidos.update(this.pedido.id, { estado: 'Cancelado' });

      // 2. Devolver el stock a los productos
      for (const item of this.pedido.items) {
        if (item.producto.id) {
          const prodDB = await this.db.productos.get(item.producto.id);
          if (prodDB) {
            prodDB.stock += item.cantidad;
            await this.db.productos.update(item.producto.id, { stock: prodDB.stock });
          }
        }
      }
      // 3. Recargar los datos
      this.pedido = await this.db.pedidos.get(this.pedido.id) || null;
    }
  }

  // Lógica para marcar como pagado
  async pagarPedido() {
    if (!this.pedido || !this.pedido.id) return;

    if (confirm('¿Confirmar el pago de este pedido?')) {
      await this.db.pedidos.update(this.pedido.id, { estado: 'Pagado' });
      this.pedido = await this.db.pedidos.get(this.pedido.id) || null;
    }
  }
}