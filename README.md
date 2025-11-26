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
3. Configura `.env.local` con JWT_SECRET y POSTGRES_URL
4. `npm run dev`

## Despliegue en Vercel

1. Instala Vercel CLI: `npm i -g vercel`
2. Login: `vercel login`
3. Despliega: `vercel --prod`
4. Configura DB en Vercel Postgres y actualiza env vars.

## PWA

Para agregar PWA, instala next-pwa y configura next.config.js.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
