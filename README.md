# 🚌 La Buseta — MVP

**Proyecto académico — Simulación Scrum**

Plataforma web para el restaurante "La Buseta" que permite a los clientes consultar el menú, reservar mesas y realizar pedidos en línea. El restaurante puede gestionar reservas y pedidos desde un panel administrativo.

## Historias de Usuario implementadas

| HU | Descripción | Prioridad |
|---|---|---|
| HU01 | Registro e inicio de sesión de cliente | Must |
| HU02 | Ver menú digital por categorías con precios | Must |
| HU03 | Reservar mesa con validación de capacidad y horario | Must |
| HU04 | Realizar pedido (mesa o domicilio) con carrito | Must |
| HU06 | Panel de administración de reservas y pedidos | Should |
| HU07 | Cancelar o modificar una reserva | Should |

## Requisitos

- **Node.js** v18 o superior
- **npm** v9 o superior
- Sistema operativo: Windows, macOS o Linux

## Instalación y ejecución

```bash
# 1. Clonar el repositorio
git clone https://github.com/krlcfr/mvp_la_buseta.git
cd mvp_la_buseta

# 2. Instalar dependencias
cd backend
npm install

# 3. Iniciar el servidor
npm start
```

El servidor arranca en **http://localhost:3000**

> La base de datos SQLite se crea automáticamente en el primer inicio con datos de prueba (menú con 17 ítems y un usuario admin).

## Credenciales de prueba

| Rol | Correo | Contraseña |
|---|---|---|
| Administrador | cesar@labuseta.com | admin123 |
| Cliente | Crear cuenta desde el formulario de registro | — |

## Estructura del proyecto

```
MVP/
├── backend/
│   ├── server.js          → Punto de entrada (Express)
│   ├── db.js              → Configuración SQLite + seed data
│   ├── package.json
│   ├── routes/
│   │   ├── auth.js        → Registro/Login (HU01)
│   │   ├── menu.js        → Menú digital (HU02)
│   │   ├── reservations.js → Reservas (HU03, HU07)
│   │   ├── orders.js      → Pedidos (HU04)
│   │   └── admin.js       → Panel admin (HU06)
│   └── middleware/
│       └── auth.js        → JWT middleware
├── frontend/
│   ├── index.html         → Landing page
│   ├── login.html
│   ├── register.html
│   ├── menu.html
│   ├── reserve.html
│   ├── order.html
│   ├── my-reservations.html
│   ├── admin.html
│   ├── shared.js          → Cliente API + auth
│   └── css/style.css
└── docs/                  → Documentación del sprint Scrum
```

## API Endpoints

### Auth
- `POST /api/auth/registro` — Crear cuenta
- `POST /api/auth/login` — Iniciar sesión
- `GET /api/auth/perfil` — Obtener perfil (requiere token)

### Menú
- `GET /api/menu` — Menú completo agrupado por categorías

### Reservas
- `POST /api/reservas` — Crear reserva (requiere token)
- `GET /api/reservas/mis-reservas` — Mis reservas (requiere token)
- `PUT /api/reservas/:id` — Modificar reserva (requiere token)
- `DELETE /api/reservas/:id` — Cancelar reserva (requiere token)

### Pedidos
- `POST /api/pedidos` — Crear pedido (requiere token)
- `GET /api/pedidos/mis-pedidos` — Mis pedidos (requiere token)

### Admin
- `GET /api/admin/reservas?fecha=YYYY-MM-DD` — Reservas del día (requiere admin)
- `GET /api/admin/reservas/hoy` — Estadísticas del día (requiere admin)
- `PUT /api/admin/reservas/:id/estado` — Cambiar estado de reserva (requiere admin)
- `GET /api/admin/pedidos` — Pedidos pendientes (requiere admin)
- `PUT /api/admin/pedidos/:id/estado` — Cambiar estado de pedido (requiere admin)

## Stack técnico

- **Backend:** Node.js, Express, SQLite (sql.js)
- **Frontend:** HTML5, CSS3, JavaScript vanilla
- **Autenticación:** JWT (jsonwebtoken + bcryptjs)
