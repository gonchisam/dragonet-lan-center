import { Producto } from './producto';

export interface ItemPedido {
  producto: Producto;
  cantidad: number;
  subtotal: number;
}

export interface Pedido {
  id?: number;
  fecha: Date;
  items: ItemPedido[];
  total: number;
  estado: 'Pendiente' | 'Pagado' | 'Cancelado';
}