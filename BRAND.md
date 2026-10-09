# Lendara — Brand & Design Brief para desarrollo

Este documento resume TODAS las decisiones de marca ya cerradas. No renegociar estos puntos sin volver a discutirlos con el equipo — ya pasamos por varias iteraciones para llegar acá.

## Qué es Lendara

Infraestructura financiera B2B para Latinoamérica sobre Stellar. Dos productos:

1. **Lendara Anchor** (en construcción, es lo que se lanza primero) — riel ARS↔USDC y CRC↔USDC para que otras fintechs/wallets lo integren por atrás. NO es un producto de consumo final. El comprador es otra empresa que necesita el riel, no una persona moviendo su propia plata.
2. **Lendara Tokenización** (SDK ya existe como prototipo — `@lendara/sdk`, RWA tokenization; a futuro se convierte en herramienta más completa. **Trustless Work quedó descartado** por recomendación legal sobre la confianza del cliente: el servicio de escrow será nativo de Lendara o de un tercero, todavía a resolver. No nombrar proveedor de escrow en el sitio hasta que se decida). Hoy se muestra como "producto" en el sitio pero con estado "temprano/SDK", no como algo terminado.

Referencia de arquitectura de sitio: clon de la estructura de producto de Stripe (home = hub con overview de ambos productos, cada producto tiene su propia página profunda tipo stripe.com/payments).

## Paleta de color (LIGHT MODE primero, dark mode después)

```css
--color-ink: #121621;        /* dominante, texto principal y fondos oscuros puntuales */
--color-paper: #F6F4F4;      /* segundo color, fondo base en light mode */
--color-gray: #686868;       /* secundario, texto de apoyo, bordes */
--color-crimson-spark: #E22366;  /* ACENTO PUNTUAL SOLAMENTE — CTA, ícono, detalle. Nunca fondo grande, nunca >10% del área visible de una vista */
--color-deep-wine: #7A1B3D;  /* superficies medianas/grandes que necesiten color — tarjetas, headers de sección. Nunca junto a crimson-spark en el mismo componente */
--color-error: #D7473A;      /* SEPARADO del crimson de marca — corrido a naranja para que nunca se confunda con un estado de error real */
```

Reglas no negociables:
- El isotipo de Lendara SIEMPRE en Ink o en Paper. Nunca coloreado con crimson ni con el degradé rosa original (ese degradé del logo original queda solo como asset de marca gráfico, no como color de UI).
  - **Regla vigente desde el 29/09/2026 (Karen):** en el navbar y el footer el **isotipo** va en rosa (`public/Logo-Rosa.png`, color plano `#E22366`, igual a `--color-crimson-spark`). El **nombre** "Lendara" no cambia de color: Ink (navy) en el navbar y Paper en el footer. Cualquier otro uso del isotipo sigue siendo Ink o Paper.
- Crimson spark es un acento, no un color de fondo. Si una sección necesita "color", usar deep-wine.
- El estado de error usa `--color-error`, nunca `--color-crimson-spark`, para que un botón de marca y un mensaje de error nunca se confundan.
- **Contraste de texto (30/09/2026, ver `AUDITORIA-accesibilidad-y-seguridad.md`):** crimson y el rojo de error dan 3,9 a 4,1:1 sobre Paper e Ink, por debajo de los 4,5:1 que pide WCAG 2.2 AA para texto normal. Sirven para texto grande (24 px o más) y para elementos gráficos, no para texto pequeño. Texto sobre un fondo crimson: blanco (4,5:1), no Paper (4,1:1). Crimson sobre deep-wine no se usa (2,3:1).

## Tipografía (corregida — versión final)

- **Headings / display: Bebas Neue** — para titulares, impacto, marca. Google Fonts, sin costo, licencia OFL.
  ⚠️ Bebas Neue viene en un solo peso (regular) y está pensada para uso en mayúsculas —
  no intentar simular "bold" con font-weight, y evaluar el tracking (letter-spacing)
  para que no se sienta apretada en tamaños grandes. Por ser una sola variante, no sirve
  para jerarquías de peso dentro del display — esas jerarquías se resuelven con tamaño,
  no con peso.
- **Datos / body técnico: JetBrains Mono** — para montos, hashes, IDs de transacción,
  código, estados. Google Fonts, licencia OFL. Usar SIEMPRE con `font-variant-numeric:
  tabular-nums` para que las cifras no salten de ancho al cambiar (crítico en el
  componente de Transferencia Verificable, donde el monto se actualiza).
- **Body de lectura larga: Inter** — para párrafos explicativos, UI general, navegación.
  NO usar Bebas Neue ni JetBrains Mono para bloques largos de texto — Bebas Neue en
  mayúsculas cansa la lectura en más de una línea, y el mono es más lento de leer en
  prosa larga.

## Principios de motion (de la skill de frontend-design, aplicados a Lendara)

- Un solo momento orquestado de animación en el load del hero (no fade-slide-up genérico en cada sección).
- Motion que responde a una acción del usuario (abrir, confirmar, expandir) sí; motion decorativo scroll-triggered en cada card, no.
- Respetar `prefers-reduced-motion`.

## El componente diferencial: "Transferencia Verificable"

Este es el componente más importante del sitio — es el diferencial real de producto validado con research (ni Anclap ni los grandes resuelven esto). Ya hay un mockup de referencia (ver imagen de brand board adjunta al handoff): tarjeta con estado "Completada", monto en mono con soporte tabular, hash de transacción, red (Stellar), destino, link "Ver en explorador". Construir esto como componente real y reutilizable, no como imagen estática — es lo que se muestra en el demo del hackathon.

## Qué NO hacer (evitar clichés ya descartados en el proceso de research)

- Nada de esfera/orbe con glow degradé sobre fondo negro (cliché de "dev tool" genérico, asociado directamente a Pomelo).
- Nada de rompecabezas con piezas curvas (cliché de "integración/módulos"). Si se necesita esa metáfora, usar bloques/prismas de geometría dura, no piezas de puzzle.
- Nada de vidrio líquido/glossy saturado en magenta (explorado y descartado — ver conversación de moodboard).
- No repetir un solo tratamiento de CTA con flecha "→" en todos los botones — variar.
- No poner eyebrows en mayúsculas trackeadas en cada sección por default — usar con criterio, no como plantilla.
- No inventar métricas, logos de clientes, ni certificaciones que no existen todavía (nada de "cumple SEP-24/31" hasta confirmarlo, nada de logos de partners que no son reales).

## Copy: reglas de honestidad (importante, ya hubo correcciones por esto)

- El anchor está en construcción — no afirmar que "ya funciona" salvo que el equipo confirme una demo real en testnet.
- No mencionar competidores por nombre ni insinuar que el mercado ya está ocupado ("Argentina ya tiene anchors" es un error que ya cometimos una vez — nunca repetirlo en copy público). **Excepción (30/09):** el benchmark interno del equipo (`BENCHMARK-tono-ux-vision.md` y la presentación en Figma) sí nombra a los sitios; es de uso interno y no va al sitio ni a material público.
- Cualquier cifra de producto (tiempos, volumen, uptime) tiene que ser real y verificable, no un placeholder que suene bien.
