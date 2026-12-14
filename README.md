# Lacrada

**EscrÃ­belo. SÃ©llalo. Que lo abra.**

Lacrada es una web para crear pÃ¡ginas-carta de amor digitales a partir de plantillas, pagar y compartirlas con un enlace Ãºnico. EstÃ¡ pensada para personas hispanohablantes (LatinoamÃ©rica, EspaÃ±a y latinos en Estados Unidos) y diseÃ±ada primero para celular.

## Estado real del proyecto

Implementado en cÃ³digo:

- Home, plantillas, demos y editor mobile-first con vista previa.
- 6 plantillas: aniversario, San ValentÃ­n, pedida de noviazgo, perdÃ³name, cumpleaÃ±os y a distancia.
- Mini-pÃ¡gina con portada tipo sobre, adornos/partÃ­culas, fotos, recuerdos, mensaje secreto y widgets interactivos.
- Borrador local (`localStorage`) + sincronizaciÃ³n con Supabase.
- Supabase: tablas `cartas`, `fotos`, `pagos`, `eventos`, RLS, bucket privado `cartas-fotos`.
- Pago server-side con interfaz `PaymentProvider` (Paddle implementado; dLocal Go implementado a nivel de proveedor, pendiente de credenciales/prueba sandbox).
- Webhook firmado + validaciÃ³n de monto/moneda/referencia + idempotencia. **Solo el webhook activa la carta**.
- PÃ¡gina pÃºblica `/c/[slug]`: no expone contenido si no estÃ¡ pagada/vigente; fotos por URLs firmadas.
- Flujo post-pago `/listo/[id]`: verifica estado real, muestra enlace, QR, WhatsApp y enlace privado de ediciÃ³n.
- Correo transaccional por Brevo (al aprobar pago) con enlace pÃºblico + enlace privado de ediciÃ³n.
- RecuperaciÃ³n/ediciÃ³n por token: `/editar/[token]`.
- Admin mÃ­nimo protegido por `ADMIN_SECRET`: buscar carta, ver pagos, reenviar correo.
- Rate limiting bÃ¡sico en APIs sensibles.
- Limpieza de borradores viejos: `GET /api/cron/cleanup` (Bearer `CRON_SECRET` o `ADMIN_SECRET`).
- Legales: tÃ©rminos, privacidad, reembolsos y reporte.
- SEO tÃ©cnico: `robots.ts`, `sitemap.ts`, `opengraph-image`, `noindex` en pÃ¡ginas privadas.

## Lo que falta para salir a producciÃ³n

Esto depende de configuraciÃ³n/cuentas (no de cÃ³digo):

1. Crear proyecto Supabase y ejecutar `supabase/schema.sql`.
2. Crear bucket privado `cartas-fotos`.
3. Configurar Paddle Billing sandbox (producto, precios, webhook, client token, API key).
4. Configurar Brevo (API key y remitente verificado).
5. Desplegar en Vercel y poner `NEXT_PUBLIC_APP_URL` con el dominio real.
6. Probar pago real en sandbox de punta a punta.
7. Cargar credenciales dLocal Go y probar (Fase 5b).
8. Revisar textos legales finales con criterio legal de tu paÃ­s/operaciÃ³n.

## TecnologÃ­as

- [Next.js](https://nextjs.org/) (App Router) + TypeScript
- [Tailwind CSS](https://tailwindcss.com/)
- [Supabase](https://supabase.com/) (Postgres + Storage privado)
- [Paddle Billing](https://www.paddle.com/billing)
- [dLocal Go](https://dlocalgo.com/) (proveedor integrado, pendiente configurar)
- [Brevo](https://www.brevo.com/) (correo transaccional por API)

## Desarrollo local

```bash
npm install
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000).

## Variables de entorno

Copia `.env.example` a `.env.local` y completa los valores.

```bash
# App
NEXT_PUBLIC_APP_URL=http://localhost:3000

# Supabase
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
SUPABASE_STORAGE_BUCKET=cartas-fotos

# Pagos
PAYMENT_PROVIDER=paddle

# Paddle
PADDLE_ENV=sandbox
NEXT_PUBLIC_PADDLE_CLIENT_TOKEN=
PADDLE_API_KEY=
PADDLE_WEBHOOK_SECRET=
PADDLE_PRICE_ESENCIAL_ID=
PADDLE_PRICE_ESPECIAL_ID=

# dLocal Go
DLOCAL_API_KEY=
DLOCAL_SECRET_KEY=
DLOCAL_ENV=sandbox

# Email (Brevo)
BREVO_API_KEY=
BREVO_SENDER_EMAIL=lacradasoporte@gmail.com
BREVO_SENDER_NAME=Lacrada

# Admin / cron
ADMIN_SECRET=
CRON_SECRET=
```

## Supabase

1. Crea un proyecto en Supabase.
2. En SQL Editor ejecuta `supabase/schema.sql`.
3. Crea el bucket `cartas-fotos` como **privado**.
4. Usa la `service_role` key solo en servidor (`SUPABASE_SERVICE_ROLE_KEY`).

## Webhooks

- Paddle: `POST /api/payments/paddle/webhook`
- dLocal Go: `POST /api/payments/dlocal/webhook`

Para pruebas locales necesitas un tÃºnel HTTPS (ngrok/cloudflared) apuntando a tu app.

## Notas de seguridad

- Las claves secretas nunca van en `NEXT_PUBLIC_*`.
- El precio se calcula en servidor.
- La carta solo se activa desde webhook validado.
- `/c/[slug]` no devuelve contenido sin pago confirmado y vigente.
- Las fotos usan URLs firmadas temporales.
- Los enlaces de ediciÃ³n son tokens largos; solo se guarda el hash en BD.
- Las APIs de creaciÃ³n/pago/estado tienen rate limiting bÃ¡sico.
- Las pÃ¡ginas privadas llevan `noindex`.

## Scripts

```bash
npm run dev
npm run lint
npm run build
npm run start
```


