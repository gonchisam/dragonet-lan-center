import { Injectable } from '@angular/core';
import Dexie, { Table } from 'dexie';
import { Producto } from '../models/producto';
import { Pedido } from '../models/pedido';

@Injectable({
  providedIn: 'root'
})
export class DbService extends Dexie {
  productos!: Table<Producto, number>;
  pedidos!: Table<Pedido, number>;

  constructor() {
    super('DragonetDB'); // Nombre de la base de datos en el navegador
    
    // Definimos las "tablas" de la base de datos
    this.version(1).stores({
      productos: '++id, nombre, categoria', // ++id significa autoincrementable
      pedidos: '++id, estado, fecha'
    });

    this.cargarDatosIniciales();
  }

  // Cargar los productos solo la primera vez
  async cargarDatosIniciales() {
    const count = await this.productos.count();
    if (count === 0) {
      await this.productos.bulkAdd([
        { nombre: 'Papas Picantes', categoria: 'Snacks', precio: 2, stock: 20 },
        { nombre: 'Papas Normales', categoria: 'Snacks', precio: 2, stock: 20 },
        { nombre: 'Nachos Queso', categoria: 'Snacks', precio: 2, stock: 20 },
        { nombre: 'Nachos Picantes', categoria: 'Snacks', precio: 2, stock: 20 },
        { nombre: 'Galleta Wafer', categoria: 'Golosinas', precio: 7, stock: 30 },
        { nombre: 'Chocolate X6', categoria: 'Golosinas', precio: 2, stock: 20 },
        { nombre: 'Chocolate Kilombo', categoria: 'Golosinas', precio: 3.50, stock: 20 },
        { nombre: 'Sopa Ajinomen', categoria: 'Comida', precio: 10, stock: 48 },
        { nombre: 'Coca Cola Mini', categoria: 'Bebidas', precio: 3, stock: 48 },
        { nombre: 'Fanta Mini', categoria: 'Bebidas', precio: 3, stock: 48 },
        { nombre: 'Sprite Mini', categoria: 'Bebidas', precio: 3, stock: 48 },
        { nombre: 'Coca Cola Popular', categoria: 'Bebidas', precio: 7, stock: 48 },
        { nombre: 'Fanta Popular', categoria: 'Bebidas', precio: 7, stock: 48 },
        { nombre: 'Sprite Popular', categoria: 'Bebidas', precio: 7, stock: 48 },
      ]);
      console.log('Productos iniciales cargados con éxito');
    }
  }
}