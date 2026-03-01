 # NOC - Network Operations Center

Sistema de monitoreo y gestión de incidentes diseñado con **Clean Architecture**, que permite registrar, persistir y notificar logs de aplicaciones en tiempo real.

---

## 📋 Características

- ✅ **Persistencia multicapa**: FileSystem, MongoDB y PostgreSQL
- ✅ **Notificaciones por email** con adjuntos de logs (Gmail SMTP + Nodemailer)
- ✅ **Tareas programadas** con Cron para monitoreo continuo
- ✅ **Arquitectura limpia** con separación clara de responsabilidades
- ✅ **Testing integral** con Jest (unit e integration tests)
- ✅ **Docker Compose** para entornos de testing
- ✅ **Variables de entorno** diferenciadas (`.env` prod / `.env.test`)

---

## 🏗️ Arquitectura

El proyecto sigue los principios de **Clean Architecture**, garantizando testabilidad y mantenibilidad:

```
src/
├── domain/              # Capa de dominio (independiente)
│   ├── entities/        # LogEntity, LogSeverityLevel
│   ├── datasources/     # Contratos abstractos de datasources
│   ├── repository/      # Contratos de repositorios
│   └── use-cases/       # Casos de uso (check-service, send-logs)
│
├── infrastructure/      # Implementaciones concretas
│   ├── datasources/     # FileSystem, Mongo, Postgres
│   └── repositories/    # LogRepositoryImpl
│
├── data/                # Configuración de bases de datos
│   └── mongo/           # Modelos y conexión MongoDB
│
├── config/              # Configuración y plugins
│   └── plugins/         # envs.plugin, prisma.plugin
│
└── presentation/        # Capa de presentación
    ├── email/           # EmailService
    └── server.ts        # Punto de entrada
```

### Capas

| Capa | Responsabilidad |
|------|----------------|
| **Domain** | Entidades y reglas de negocio (sin dependencias externas) |
| **Infrastructure** | Implementaciones de datasources (FileSystem, MongoDB, PostgreSQL) |
| **Application** | Casos de uso (check-service, send-email-logs) |
| **Presentation** | Server, email service y orquestación |

---

## 🛠️ Tech Stack

| Tecnología | Uso |
|-----------|-----|
| **Node.js** + **TypeScript** | Runtime y tipado |
| **MongoDB** + **Mongoose** | Base de datos NoSQL |
| **PostgreSQL** + **Prisma** | Base de datos relacional con ORM |
| **Nodemailer** | Envío de emails con attachments |
| **Cron** | Jobs programados |
| **Jest** + **ts-jest** | Testing framework |
| **Docker Compose** | Contenedores para testing |
| **dotenv** | Gestión de variables de entorno |

---

## 🚀 Instalación

```bash
# Clonar repositorio
git clone <repo-url>
cd 05-NOC

# Instalar dependencias
npm install

# Configurar variables de entorno
cp .env.example .env
cp .env.example .env.test

# Levantar bases de datos de desarrollo
docker compose up -d

# Migrar base de datos de PostgreSQL
npm run prisma:migrate
```

---

## ⚙️ Scripts disponibles

```bash
# Desarrollo
npm run dev                    # Modo watch con hot-reload

# Producción
npm run build                  # Compilar TypeScript
npm start                      # Ejecutar versión compilada

# Testing
npm run docker:test            # Levantar contenedores de test
npm test                       # Ejecutar todos los tests
npm run test:watch             # Tests en modo watch
npm run test:coverage          # Generar reporte de cobertura

# Base de datos
npm run prisma:migrate         # Migrar PostgreSQL (prod)
npm run prisma:migrate:test    # Migrar PostgreSQL (test)
```

---

## 🧪 Testing

El proyecto cuenta con **testing integral** con Jest:

- ✅ **Unit tests**: Entities, use cases, datasources
- ✅ **Integration tests**: MongoDB, PostgreSQL, FileSystem
- ✅ **Mocks tipados**: Sin usar `any`, usando interfaces

### Ejecutar tests

```bash
# Todos los tests
npm test

# Tests específicos
npm test -- mongo-log.datasource.test.ts

# Con detección de handles abiertos
npm test -- --detectOpenHandles
```

### Cobertura actual

```bash
npm run test:coverage
```

Se generan reportes en formato HTML en `coverage/lcov-report/index.html`.

---

## 📦 Datasources implementados

| Datasource | Tecnología | Tests |
|-----------|-----------|-------|
| `FileSystemDataSource` | Node.js `fs` | ✅ |
| `MongoLogDataSource` | MongoDB + Mongoose | ✅ |
| `PostgresLogDataSource` | PostgreSQL + Prisma | ✅ |

Todos implementan la interfaz `LogDataSource` del dominio.

---

## 📧 Email Service

Envío automático de logs por email con archivos adjuntos:

```typescript
await emailService.sendEmailWithFileSystemAttachment([
  'user@example.com'
]);
```

Configuración en `.env`:
```env
MAILER_SERVICE=gmail
MAILER_EMAIL=tu-email@gmail.com
MAILER_SECRET_KEY=tu-app-password
```

---

## 🐳 Docker

### Testing

```bash
# Levantar contenedores de test
docker compose -f docker-compose.test.yml --env-file .env.test up -d

# Detener contenedores
docker compose -f docker-compose.test.yml down
```

### Bases de datos

- **MongoDB**: `localhost:27017`
- **PostgreSQL**: `localhost:5432`

---

## 📝 Variables de entorno

### `.env` (Producción)
```env
PORT=3000
MONGO_URL=mongodb://user:pass@localhost:27017
MONGO_DB_NAME=NOC
POSTGRES_URL=postgresql://postgres:pass@localhost:5432/NOC
MAILER_EMAIL=email@gmail.com
MAILER_SECRET_KEY=app-password
```

### `.env.test` (Testing)
```env
MONGO_DB_NAME=NOC-TEST
POSTGRES_URL=postgresql://postgres:pass@localhost:5432/NOC-TEST
POSTGRES_TEST_URL=postgresql://postgres:pass@localhost:5432/NOC-TEST
```

---

## 📚 Casos de uso

### `CheckService`
Monitorea servicios externos y registra logs según disponibilidad.

### `SendEmailLogs`
Envía logs por email con archivos adjuntos desde el filesystem.

---

## 🧑‍💻 Autor

Proyecto desarrollado como parte del curso **Backend con Node.js** de Fernando Herrera.

---

## 📄 Licencia

ISC