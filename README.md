# Gestión Académica - API (fixme)

API REST hecha con NestJS + Prisma + PostgreSQL, con autenticación JWT y un
CRUD para 3 tablas: usuarios, cursos y matrículas.

> Este repositorio se usa como ejercicio de práctica: a propósito tiene
> errores regados en el código. Esta es la versión más sencilla de la
> serie: la mayoría son errores de sintaxis, tipos y lógica básica, y
> además **están marcados con un comentario `// BUG:`** justo donde están,
> explicando cuál es el problema. La idea es que los encuentres, entiendas
> por qué están mal y los corrijas.

## Requisitos

- Node.js 20+
- PostgreSQL corriendo localmente (o accesible por red)

## Cómo levantar el proyecto

1. Las dependencias ya están instaladas (`node_modules` incluido). Si
   hiciera falta, `npm install`.

2. El archivo `.env` ya viene con credenciales de ejemplo para un
   PostgreSQL local. Ajústalas si tu base de datos usa otras:

   ```
   DATABASE_URL="postgresql://postgres:postgres@localhost:5432/academia_fixme?schema=public"
   JWT_SECRET="cambia-este-secreto"
   ```

3. Genera el cliente de Prisma y corre las migraciones:

   ```bash
   npm run prisma:generate
   npm run prisma:migrate
   ```

4. (Opcional) Siembra datos de ejemplo (usuario admin + un par de cursos):

   ```bash
   npm run prisma:seed
   ```

   Usuario admin: `admin@academia.com` / `Admin123!`

5. Levanta el servidor en modo desarrollo:

   ```bash
   npm run start:dev
   ```

   **Nota:** con los bugs actuales, el proyecto no compila hasta que
   corrijas algunos de ellos. Lee con calma lo que te marca la terminal.

## Estructura del proyecto

```
src/
  prisma/         conexión a la base de datos (PrismaService/PrismaModule)
  auth/           registro, login y JWT (guards, decorators, dto)
  users/          usuarios
  cursos/         cursos que ofrece la institución
  matriculas/     solicitudes de matrícula de un usuario a un curso
  main.ts         arranque de la app (aquí se configura el ValidationPipe)
prisma/
  schema.prisma   modelo de datos (User, Curso, Matricula)
  seed.ts         datos de ejemplo
```

## Recursos

- `POST /auth/register`, `POST /auth/login`
- `GET /users/me` (requiere estar logueado)
- `GET /cursos`, `GET /cursos/:id` (público)
- `POST /cursos`, `PATCH /cursos/:id`, `DELETE /cursos/:id` (requiere rol
  `ADMIN`)
- `POST /matriculas`, `GET /matriculas/mias` (requiere estar logueado)
- `GET /matriculas`, `PATCH /matriculas/:id` (requiere rol `ADMIN`; al
  aprobar una matrícula se descuenta un cupo del curso)

## Reto

Hay **10 bugs** escondidos en distintas capas (dto, services, controllers,
guards, main.ts), cada uno marcado con un comentario `// BUG:`. Como no
hay Swagger todavía, prueba los endpoints con Postman, Insomnia, Thunder
Client o el REST Client de tu editor.

Tips:

- Varios bugs impiden que el proyecto compile. Arréglalos primero: el
  editor (o la terminal al correr `npm run build`) te dice exactamente el
  archivo y la línea.
- Una vez que compile, prueba cada endpoint (register, login, y las rutas
  protegidas con el token) y compará el resultado contra lo que debería
  pasar según la descripción de "Recursos".
- Presta atención a los códigos de estado HTTP (200 vs 201, 404 vs 500):
  a veces la pista está ahí.
