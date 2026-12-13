# Rediseño Lacrada (implementación)

## Resumen
- Se aplicó la paleta marfil/vino/cereza del prompt maestro y se mantuvo el logo original (SVG inline en `src/components/logo.tsx` y `src/app/icon.svg` sin redibujar).
- Se rediseñó la portada para tráfico de Facebook: titular nuevo, sobre interactivo con sello dorado, muestra pública, CTA principal “Crear mi carta de amor” y nota de pago visible.
- Se rediseñó catálogo de plantillas con miniatura por ocasión, modal “Ver ejemplo” (con retorno de foco al cerrar) y CTA “Usar esta plantilla”.
- Se conservaron rutas, contratos API, borradores, tokens, pagos, precios y lógica de activación por webhook.

## Tokens / estilos
- Archivo: `src/app/globals.css`.
- Variables base: `--fondo #FFF8EF`, `--papel #FFFDF9`, `--rosa-suave #F7E5E6`, `--tinta #451328`, `--secundario #67414B`, `--vino #891339`, `--cereza #C81443`, `--cereza-activo #A10E35`, `--oro #EBC57F`, `--borde #8B6471`, `--error #B42318`, `--exito #1D6649`.
- Aliases compatibles (`--paper`, `--wine`, `--seal`, etc.) mapeados a la nueva paleta para no romper componentes existentes.
- Foco visible: 3px vino, offset 3px. `prefers-reduced-motion` reduce animaciones.

## Rutas / anclas principales
- `/` portada. Anclas: `#plantillas`, `#como-funciona`, `#precios`, `#preguntas` (con `scroll-mt-24`).
- `/plantillas` catálogo completo.
- `/crear/[plantilla]` editor (plantillas: aniversario, san-valentin, pedida-noviazgo, perdoname, cumpleanos-amor, a-distancia).
- `/demo/[plantilla]` demo pública completa.
- `/c/[slug]` carta pública (solo pagada/vigente; noindex).
- `/listo/[id]` confirmación/estado de pago (noindex).
- `/editar/[token]` edición privada por token (noindex).
- `/admin` admin interno (noindex).
- Legales: `/terminos`, `/privacidad`, `/reembolsos`, `/reportar`.
- APIs: `/api/letters`, `/api/letters/[id]`, `/api/letters/[id]/photos`, `/api/payments/checkout`, `/api/payments/status`, `/api/payments/paddle/webhook`, `/api/payments/dlocal/webhook`, `/api/admin/letters*`, `/api/cron/cleanup`.

## Componentes clave
- Header: `src/components/site-header.tsx` (logo original, links, CTA, menú móvil accesible).
- Hero/sobre: `src/components/home/hero.tsx` (sobre SVG/CSS, sello dorado, muestra, estados cerrado/abriendo/abierto/cerrando, reduced-motion, “Volver a cerrar”, “Usar esta plantilla”, “Leer sin animación”).
- Catálogo: `src/components/templates/template-catalog.tsx` (miniaturas, modal ejemplo, Escape/cierre, retorno de foco).
- Home: `src/components/home/template-gallery.tsx`, `how-it-works.tsx`, `pricing.tsx`, `faq.tsx`.
- Footer: `src/components/site-footer.tsx` (tagline + CTA crear).
- Editor: `src/components/editor/letter-editor.tsx` + `editor-steps.tsx` + `letter-preview.tsx` + `share-funnel.tsx`.
- Carta pública: `src/components/letter/letter-site.tsx`, `public-letter.tsx`, `src/app/c/[slug]/page.tsx`.
- Pago/estado: `src/components/payments/listo-client.tsx`.
- Config: `src/config/templates.ts`, `src/config/pricing.ts`, `src/content/es.ts`.

## Identidad por plantilla
- Aniversario: sobre #891339 / fondo #FFE6E6.
- San Valentín / Amor y Amistad: #E63968 / #FFEAF0.
- Pedida de noviazgo: #E8C88D / #FFF5DC.
- Perdóname: #B8D5ED / #EDF6FC.
- Cumpleaños de mi amor: #FFB889 / #FFEDD9.
- A distancia: #C4B5EA / #F0EAFB.

## Estados importantes
- Editor: autosave local + sync servidor; límite de fotos por UI; vista previa móvil con toggle.
- Pago: pendiente/aprobado/rechazado/error; redirección no activa carta; webhook firma+monto+moneda+referencia+idempotencia.
- Carta pública: pendiente/no disponible/expirada sin filtrar contenido.
- Demo: muestra pública, noindex, no cobra.

## Cómo probar localmente
```bash
npm install
npm run dev
# abrir http://localhost:3000
```
Comprobación técnica:
```bash
npm run lint
npm run build
npm run start
```

## QA ejecutado (esta sesión)
- `npm run lint`: OK (4 warnings existentes de `<img>` en editor/letter-site).
- `npm run build`: OK.
- Verificación manual local por código/rutas generadas; no se ejecutaron pruebas en dispositivos físicos reales, Safari iOS real, ni navegador integrado real de Facebook.

## Pendientes / depende de configuración
- Credenciales reales Supabase/Paddle/Resend/dLocal en `.env.local`.
- Webhooks públicos (deploy) para confirmar pago real.
- Prueba E2E de compra sandbox con correo real.
- Ajuste visual fino adicional si el usuario pide cambios (“algo que no me gustó”, aún no especificado).
- Capturas/QA en dispositivos reales y Facebook in-app browser (pendiente).