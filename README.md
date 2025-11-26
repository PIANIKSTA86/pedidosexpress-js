# Sistema de Pedidos NIA

Aplicación PWA para gestión de pedidos de inventario.

## Características
- Autenticación con roles (admin/vendedor)
- Gestión de productos, clientes y pedidos
- Reportes para admin
- Soporte offline básico

## Instalación

1. Clona el repo
2. `npm install`
3. Configura `.env.local` con variables de MySQL (ver abajo)
4. Instala y configura MySQL localmente
5. `npm run dev`

## Configuración de Base de Datos

Crea una base de datos MySQL llamada `pedidos_nia` y configura las variables en `.env.local`:

```
MYSQL_HOST=localhost
MYSQL_USER=tu_usuario
MYSQL_PASSWORD=tu_password
MYSQL_DATABASE=pedidos_nia
JWT_SECRET=tu_secreto
```

Ejecuta `http://localhost:3000/api/setup` para inicializar tablas y datos de prueba.

## Despliegue en Vercel

1. Instala Vercel CLI: `npm i -g vercel`
2. Login: `vercel login`
3. Despliega: `vercel --prod`
4. Configura DB MySQL externa (ej. PlanetScale) y actualiza env vars.

## PWA

Para agregar PWA, instala next-pwa y configura next.config.js.
