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
        { nombre: 'Papas Picantes', categoria: 'Snacks', precio: 2, stock: 20, imagen: '/img/papa-picante.jpg'},
        { nombre: 'Papas Normales', categoria: 'Snacks', precio: 2, stock: 20, imagen: '/img/papa-normal.jpg'},
        { nombre: 'Nachos Queso', categoria: 'Snacks', precio: 2, stock: 20, imagen: '/img/nacho.jpg' },
        { nombre: 'Nachos Picantes', categoria: 'Snacks', precio: 2, stock: 20, imagen: '/img/nachopicante.jpg' },
        { nombre: 'Galleta Wafer', categoria: 'Golosinas', precio: 7, stock: 30, imagen: '/img/wafer.jpg' },
        { nombre: 'Chocolate X6', categoria: 'Golosinas', precio: 2, stock: 20, imagen: '/img/x6.jpg' },
        { nombre: 'Chocolate Kilombo', categoria: 'Golosinas', precio: 3.50, stock: 20, imagen: '/img/kilombo.jpg' },
        { nombre: 'Sopa Ajinomen', categoria: 'Comida', precio: 10, stock: 48, imagen: '/img/ajinomen.jpg' },
        { nombre: 'Coca Cola Mini', categoria: 'Bebidas', precio: 3, stock: 48, imagen: '/img/cocamini.jpg' },
        { nombre: 'Fanta Mini', categoria: 'Bebidas', precio: 3, stock: 48, imagen: '/img/fantamini.jpg' },
        { nombre: 'Sprite Mini', categoria: 'Bebidas', precio: 3, stock: 48, imagen: '/img/spritemini.jpg' },
        { nombre: 'Coca Cola Popular', categoria: 'Bebidas', precio: 7, stock: 48, imagen: '/img/cocapopular.jpg' },
        { nombre: 'Fanta Popular', categoria: 'Bebidas', precio: 7, stock: 48, imagen: '/img/fantapopular.jpg' },
        { nombre: 'Sprite Popular', categoria: 'Bebidas', precio: 7, stock: 48, imagen: '/img/spritepopular.jpg' },
      ]);
      console.log('Productos iniciales cargados con éxito');
    }
  } 
}