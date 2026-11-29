# Olam Store

Aplicación web de **Olam Store**, un emprendimiento de venta de perfumes, electrónicos y accesorios.
Proyecto de la electiva *Desarrollo de aplicaciones web* (Corporación Universitaria Iberoamericana).

- **Back-end:** Java 17 + Spring Boot 3 (API REST), Spring Data JPA, base de datos H2 en memoria y documentación con Swagger (springdoc-openapi).
- **Front-end:** React 18 + Vite, React Router, Axios, Hooks (`useState`, `useEffect`, `useContext`, `useReducer`) y Context API.

## Estructura

```
olam-store/
├── backend/    API REST (Spring Boot)
└── frontend/   Interfaz (React)
```

## Cómo ejecutarlo

### 1. Back-end (puerto 8080)
Requisitos: JDK 17 y Maven.
```bash
cd backend
mvn spring-boot:run
```
- API: http://localhost:8080/api/productos
- Swagger UI: http://localhost:8080/swagger-ui.html
- Consola H2: http://localhost:8080/h2-console (JDBC URL `jdbc:h2:mem:olamdb`, usuario `sa`, sin contraseña)

### 2. Front-end (puerto 5173)
Requisitos: Node.js 18 o superior.
```bash
cd frontend
cp .env.example .env
npm install
npm run dev
```
Abrir http://localhost:5173

## Endpoints principales

| Método | Ruta | Descripción |
|---|---|---|
| GET | `/api/productos` | Lista los productos (filtro opcional `?categoria=`) |
| GET | `/api/productos/{id}` | Consulta un producto |
| POST | `/api/productos` | Crea un producto |
| PUT | `/api/productos/{id}` | Actualiza un producto |
| DELETE | `/api/productos/{id}` | Elimina un producto |
| POST | `/api/pedidos` | Registra un pedido y descuenta el stock |
| GET | `/api/pedidos` | Lista los pedidos |

## Despliegue
- Front-end: `npm run build` genera la carpeta `dist/`, que se puede publicar en Vercel o Netlify (variable `VITE_API_URL` con la URL pública del back-end).
- Back-end: `mvn clean package` genera un `.jar` ejecutable (`java -jar target/olam-store-api-1.0.0.jar`) que se puede desplegar en Render o Railway. Hay que cambiar el origen permitido en `CorsConfig` por la URL pública del front-end.

## Autora
Milagro Saray Barrera Rodriguez
