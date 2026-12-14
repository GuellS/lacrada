# LACRADA — Mejorar SOLO móvil (portada con sobre)

## 0. Objetivo y regla de oro

Mejorar la experiencia de la portada **únicamente en celular**. La versión de escritorio ya está aprobada y **no se toca**: ni aspecto, ni animación, ni tiempos, ni posiciones, ni copy.

Regla de decisión: **si un cambio afecta a un ancho ≥ 640 px, no se aplica.**

## 1. Contexto del proyecto (no lo investigues desde cero)

- Next.js 16 (App Router) + TypeScript + Tailwind + GSAP/ScrollTrigger.
- Portada: `src/components/home/hero-scroll-intro.tsx`; fondo 3D: `src/components/home/letter-space.tsx`.
- Puntos de corte reales del proyecto: **`sm:` = 640 px** y **`md:` = 768 px**. No existe `max-md` en uso; usa `sm:` / `max-sm:` para aislar móvil.
- Ya existe un ajuste móvil previo: la escena `cover` usa `top-[47%] sm:top-1/2` y el sobre `max-w-[17rem] sm:max-w-[28rem]`. Parte de ahí, no lo reinventes.
- Recorrido: `min-h-[420svh] md:min-h-[520svh]`; escenas con `pin` + `scrub` reversible.
- No modifiques precios, pagos, Supabase, API, ni lógica de negocio.
- **Trabaja en local. No hagas `git push` ni despliegues.**

## 2. Diagnóstico móvil (reproducir antes de tocar código)

Reproduce a **360×640** y **390×844** (y 320×568 como caso extremo) con entrada táctil.

Síntomas esperados a confirmar:
1. Hueco excesivo arriba o contenido cortado abajo en la primera pantalla.
2. El botón «Abrir mi página» queda total o parcialmente fuera del viewport inicial.
3. Adornos (`letter-space`, sparkles) se superponen al texto o interceptan toques.
4. Tramos vacíos en el recorrido (por `420svh` + `pin`) que se sienten como scroll muerto.
5. Carta larga que no se puede leer hasta la firma antes de «Recuerdos».

Mide **antes de hacer clic** (las herramientas de prueba pueden desplazar la página y ocultar el fallo). Usa este fragmento:

```js
(() => {
  const button = [...document.querySelectorAll('button, a')].find(
    (el) => el.textContent.trim() === 'Abrir mi página' && el.getClientRects().length
  );
  if (!button) return { error: 'Botón de apertura no encontrado' };
  const r = button.getBoundingClientRect();
  const header = document.querySelector('header')?.getBoundingClientRect();
  const v = window.visualViewport;
  const top = v?.offsetTop ?? 0;
  const left = v?.offsetLeft ?? 0;
  const bottom = top + (v?.height ?? innerHeight);
  const right = left + (v?.width ?? document.documentElement.clientWidth);
  const hit = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2);
  return {
    scrollY,
    viewport: [right - left, bottom - top],
    boton: [r.top, r.bottom, r.width, r.height],
    dentroDePantalla:
      r.top >= Math.max(top, header?.bottom ?? 0) &&
      r.bottom <= bottom && r.left >= left && r.right <= right,
    centroLibre: !!hit && button.contains(hit),
    excesoHorizontalPx: document.documentElement.scrollWidth - document.documentElement.clientWidth,
  };
})()
```

## 3. Cómo implementar (sin romper escritorio)

- **CSS:** aplica los cambios solo en móvil (`sm:` / `max-sm:`). No cambies una clase base que se herede en escritorio.
- **JS/GSAP:** si el ajuste es de animación, aísla con `gsap.matchMedia()` y `max-width: 639px`. Al salir del rango, revierte solo lo que agregaste (estilos en línea, tweens, listeners) y verifica que escritorio vuelva sin recargar.
- **Alturas:** usa `svh`/`dvh` para barras móviles. Descuenta la altura real del header **una sola vez** y considera `env(safe-area-inset-*)`.
- **Prohibido:** desplazamientos fijos mágicos, `overflow-x: hidden` global, escalar la página con `transform: scale`, o quitar el zoom.
- **Orden del contenido en móvil (de arriba abajo):** texto de bienvenida → sobre con «Para: Sofi» → «Mi persona favorita» → frase → botón «Abrir mi página» → pista «o desliza para abrir».
- Si algo no cabe en pantallas muy bajas o en horizontal, degrada el tamaño del sobre y los márgenes; si aun así no cabe, **permite scroll natural**. Nunca recortes contenido.
- Adornos por debajo del contenido (`z-index`) y `pointer-events: none`.
- Con `prefers-reduced-motion`, la portada debe mostrar todo legible, sin animación y sin altura reservada al scroll animado.

## 4. Criterios de aceptación (solo móvil)

Probar en 320×568, 360×640, 375×667, 390×844, 412×915, 430×932 y 844×390 (horizontal), en Chromium táctil y WebKit si es posible.

- En 360×640 vertical: **el botón se ve completo, habilitado y responde al toque sin desplazar la página**.
- `excesoHorizontalPx === 0` en todos los tamaños.
- Ningún elemento del contenido queda tapado por adornos (`centroLibre === true`).
- Al tocar el botón se llega a la carta legible; se puede volver arriba y repetir sin animaciones duplicadas.
- La carta se puede leer hasta la firma antes de pasar a «Recuerdos».
- En pantallas más bajas, horizontal o con texto aumentado: accesible con scroll natural (esto es válido, no un fallo).
- Sin scroll muerto perceptible entre escenas (o reducido al mínimo justificado).
- Con movimiento reducido: contenido completo y directo.

## 5. Verificación de escritorio (bloqueante)

Captura y mide **antes y después** a 1280×720, 1363×936, 1440×900, 1920×1080, y tableta 768×1024 y 1024×768, en estos estados: portada inicial, apertura, carta, recuerdos y transición a las secciones siguientes.

Compara `getBoundingClientRect()` de: sobre, sello, botón, título de portada y escenas. Tolerancia: **0 px** en posición/tamaño de los elementos principales. Si cambió, retira solo el cambio responsable y vuelve a probar.

Prueba además el recorrido PC → móvil → PC sin recargar y anchos 639 px / 641 px.

## 6. Cierre

Ejecuta `npm run lint` y `npm run build`; corrige lo que introduzcas.

Entrega un resumen breve en español con:
1. Causa concreta del problema en celular.
2. Archivos modificados (y por qué cada cambio es móvil-only).
3. Resultado móvil con evidencia (medidas antes/después).
4. Resultado escritorio con evidencia de que no cambió.
5. Qué se probó emulado y qué no (teléfono físico, Facebook/Instagram/WhatsApp in-app): **no declares aprobada una prueba que no ejecutaste**.
