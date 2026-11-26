import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { DbService } from '../../services/db';
import { Pedido } from '../../models/pedido';

@Component({
  selector: 'app-historial',
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './historial.html',
  styleUrl: './historial.css'
})
export class Historial implements OnInit {
  private db = inject(DbService);
  
  pedidos: Pedido[] = [];
  filtroEstado: string = 'Todos';

  async ngOnInit() {
    // Cargamos los pedidos, el más reciente primero
    this.pedidos = await this.db.pedidos.reverse().toArray();
  }

  get pedidosFiltrados() {
    if (this.filtroEstado === 'Todos') return this.pedidos;
    return this.pedidos.filter(p => p.estado === this.filtroEstado);
  }
}