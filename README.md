# 🐉 Dragonet Lan Center - Sistema de Ventas (Examen Final)
estudiante: Almendras Daza Alvaro Gonzalo
Este proyecto es una aplicación web desarrollada en **Angular 20** para la gestión de ventas del Ciber Gamer dragonet. Permite consultar productos (snacks y bebidas), registrar pedidos, gestionar el stock y controlar el historial de ventas.

## 🛠️ Tecnologías Utilizadas
- **Angular 20** (Componentes Standalone, Signals, rutas).
- **Bootstrap 5** (Para el diseño responsivo, menús, tablas y formularios).
- **IndexedDB** (Base de datos del navegador, implementada con la librería Dexie.js).
- **TypeScript**.

## 💻 Instrucciones de Instalación

Para ejecutar el proyecto localmente, sigue estos pasos desded la terminal:

1. Clonar el repositorio:
   ```bash
   git clone https://github.com/gonchisam/dragonet-lan-center.git

2. Entrar a la carpeta del proyecto:
    ```bash
    cd dragonet-lan-center

3. Instalar las dependencias necesarias:
    ```bash
    npm install

4. Iniciar el servidor de desarrollo:
    ```bash
    npm start

5. Abrir el navegador en: http://localhost:4200


### 7. Uso de Imágenes Locales
- Se implementó una carpeta `public/img` en el proyecto para almacenar las imágenes de los productos.
- A través de la propiedad `imagen` en la interfaz `Producto`, se enlazan dinámicamente las rutas locales en las tarjetas del catálogo usando enlace de propiedades `[src]`.
- Se utilizó la clase de Bootstrap `object-fit: cover` (vía estilos) para asegurar que todas las imágenes mantengan una proporción adecuada y no se deformen.

---