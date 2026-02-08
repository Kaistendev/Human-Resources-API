# RRHH API

Backend para un Sistema de Gestión de Recursos Humanos (RRHH) Modular. Esta API proporciona servicios para la gestión de empleados, departamentos, contratos, asistencia y solicitudes de permisos/vacaciones.

## 🚀 Tecnologías

- **Node.js** (Entorno de ejecución)
- **Express** (Framework web)
- **Sequelize** (ORM para base de datos SQL)
- **PostgreSQL** (Base de datos relacional)
- **Zod** (Validación de esquemas y datos)
- **JWT (JSON Web Token)** (Autenticación y seguridad)
- **Jest & Supertest** (Testing)

## 📋 Prerrequisitos

Asegúrate de tener instalado:

- [Node.js](https://nodejs.org/) (versión recomendada LTS)
- [PostgreSQL](https://www.postgresql.org/)

## ⚙️ Instalación y Configuración

1.  **Clonar el repositorio:**

    ```bash
    git clone <URL_DEL_REPOSITORIO>
    cd rrhh-api
    ```

2.  **Instalar dependencias:**

    ```bash
    npm install
    ```

3.  **Configurar variables de entorno:**

    Crea un archivo `.env` en la raíz del proyecto y define las siguientes variables:

    ```env
    PORT=3000

    # Configuración de Base de Datos
    DB_NAME=nombre_de_tu_bd
    DB_USER=tu_usuario
    DB_PASS=tu_contraseña
    DB_HOST=localhost
    DB_PORT=5432

    # Seguridad
    JWT_SECRET=tu_secreto_super_seguro
    ```

## ▶️ Ejecución

- **Modo Desarrollo (con recarga automática):**

  ```bash
  npm run dev
  ```

- **Modo Producción:**
  ```bash
  npm start
  ```

La API estará disponible en: `http://localhost:3000/api/v1`

## 🧪 Testing

Para ejecutar los tests unitarios y de integración:

```bash
npm test
```

## 📚 Endpoints Principales

La API expone los siguientes recursos base bajo el prefijo `/api/v1`:

### 🔐 Autenticación (`/auth`)

- `POST /login`: Iniciar sesión y obtener token JWT.

### 👤 Usuarios (`/users`)

- `GET /`: Listar todos los usuarios (Requiere Auth).
- `POST /`: Crear un nuevo usuario (con validación de roles y datos).
- `GET /:id`: Obtener detalles de un usuario.
- `PUT /:id`: Actualizar usuario.
- `DELETE /:id`: Eliminar usuario.

### 🏢 Departamentos (`/departments`)

- Gestión de áreas y departamentos de la empresa.

### 🧑‍💼 Empleados (`/employees`)

- Administración de información personal y profesional de los empleados.

### 📄 Contratos (`/contracts`)

- Manejo de tipos de contrato, duraciones y términos.

### 📅 Asistencia (`/attendances`)

- Registro y control de asistencia de empleados.

### 🏖️ Permisos y Vacaciones (`/leave-requests`)

- Solicitud y aprobación de días libres, vacaciones o licencias.
- Tipos de permisos configurables en `/leave-types`.

## 📂 Estructura del Proyecto

```
src/
├── config/         # Configuración de BD y entorno
├── controllers/    # Lógica de los endpoints
├── models/         # Modelos de Sequelize
├── routes/         # Definición de rutas de la API
├── schemas/        # Esquemas de validación Zod
├── services/       # Lógica de negocio y consultas a BD
├── utils/          # Utilidades generales
├── app.js          # Punto de entrada de la aplicación
└── server.js       # Configuración de Express y middlewares
tests/              # Tests de integración y unitarios
```
