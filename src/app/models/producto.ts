export interface Producto {
  id?: number; // Opcional porque IndexedDB lo genera
  nombre: string;
  categoria: 'Snacks' | 'Golosinas' | 'Comida' | 'Bebidas';
  precio: number;
  stock: number;
  imagen: string;
}