# Olam Store

Aplicación web de **Olam Store**, un emprendimiento de venta de perfumes, electrónicos y accesorios.
Proyecto de la electiva *Desarrollo de aplicaciones web* (Corporación Universitaria Iberoamericana).

- **Back-end:** PHP 8 sobre Apache (XAMPP), API REST, MySQL con PDO y transacciones para el stock.
- **Front-end:** React 18 + Vite, React Router, Axios, Context API y `useReducer`.

## Estructura

```
olam-store/
├── frontend/             Interfaz en React (código editable)
└── xampp/
    ├── api/index.php     API REST (productos y pedidos)
    ├── api/config.php    Datos de conexión a MySQL
    ├── api-docs.html     Documentación de la API
    └── productos/        Fotos de los productos
```

## Cómo ejecutarlo

Requisitos: XAMPP con PHP 8 y Node.js 18 o superior.

1. Compilar el front-end:
   ```bash
   cd frontend
   npm install
   npm run build
   ```
2. Crear la carpeta `C:\xampp\htdocs\olam-store` y copiar en ella el contenido de `xampp/` y el contenido de `frontend/dist/`.
3. En el panel de XAMPP, encender **Apache** y **MySQL**.
4. Abrir http://localhost/olam-store/

La primera vez, la API crea sola la base de datos `olam_store`, las tablas y seis productos de ejemplo.
Si MySQL tiene otra clave, se cambia en `api/config.php` (por defecto: usuario `root`, sin clave).

- Documentación de la API: http://localhost/olam-store/api-docs.html
- Datos en phpMyAdmin: http://localhost/phpmyadmin, base `olam_store`

### Modo desarrollo del front-end (opcional)

Con Apache y MySQL encendidos, copiar `frontend/.env.example` como `frontend/.env` y ejecutar `npm run dev`. Abre en http://localhost:5173. Antes de volver a compilar para XAMPP, borrar el archivo `.env`.

## Endpoints principales

| Método | Ruta | Descripción |
|---|---|---|
| GET | `/api/productos` | Lista los productos (filtro opcional `?categoria=`) |
| GET | `/api/productos/{id}` | Consulta un producto |
| POST | `/api/productos` | Crea un producto |
| PUT | `/api/productos/{id}` | Actualiza un producto |
| DELETE | `/api/productos/{id}` | Elimina un producto |
| POST | `/api/pedidos` | Registra un pedido: valida el stock, calcula el total y descuenta el inventario |
| GET | `/api/pedidos` | Lista los pedidos |

## Autora
Milagro Saray Barrera Rodriguez
