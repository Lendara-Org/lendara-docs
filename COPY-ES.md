# Lendara: todos los textos del sitio

> **Idioma ES / EN (29/09, noche):** `/` tiene selector de idioma en el nav (ES por defecto, EN por toggle en la misma URL, se recuerda en el navegador; en móvil está dentro del menú). Todo el texto vive ahora **dentro de cada componente** en un objeto `COPY = { es: {...}, en: {...} }` (y las vistas por página en `app/views/`), y el idioma sale de `app/i18n/LangContext.tsx`. La versión en inglés es una traducción nueva **[N] pendiente de revisión** por el equipo. Cualquier cambio de texto en español hay que reflejarlo también en `en`. Este documento sigue describiendo solo el español. No se tradujo el sitio original (`/`, `/anchor`, `/tokenizacion`).

> **Movimiento al scrollear (29/09, noche):** deriva sutil ligada al scroll (componente `Drift`) con velocidades distintas entre texto e imágenes: títulos de "Elegí por dónde empezar", "A quién le sirve" y "Dónde va a operar" se desplazan en horizontal (±22 a 28 px); paneles del home, la imagen de "Más que un riel", los diagramas de Anchor y Tokenización (±14 a 26 px) y la imagen del CTA (±36 px) en vertical; el mapa se acerca de 92 % a 100 % al entrar. Se apaga con `prefers-reduced-motion`. No cambió ningún texto.

> **Mapa del home y lenguaje visual (29/09, noche):** debajo del mapa ya no hay la lista 01/02/03 (Costa Rica, Argentina, resto de Latinoamérica): el orden lo dicen la intro y los pines numerados. Además el sitio pasó a secciones libres sobre fondo Paper, sin caja; las cajas quedan solo en bloques de color (hero, carrusel, mapa, roadmap, estado de endpoints, transferencia verificable, CTA, footer) y en piezas concretas (tarjetas de país, caminos de Developers, fichas). No cambió ningún texto por esto, salvo la eliminación de esos tres bloques.

> **Reestructura de /soluciones (29/09):** hero sin chips y con un solo botón ("Ver Anchor"); la intro de "A quién le sirve el riel" pasó a "Cuatro maneras de usar Anchor, el riel entre moneda local y USDC." (el hero ya dice que la integra otra empresa); CTA: "¿Tu caso no está en la lista?" / "Lo vemos juntos y decidimos si el riel encaja con tu negocio." / botón "Escribinos igual". Las secciones §4.1 a §4.3 de este documento ya no reflejan eso.

> **Reestructura de /developers (29/09):** ahora es hero (sin chips; botones "Ver la documentación" y "Hablemos") → Tres caminos (Documentación: "Abrir el GitBook"; SDK de Tokenización con el comando `npm install @lendara/sdk` dentro de la tarjeta; Sandbox y estado, Próximamente) → Estado de los endpoints (SEP-24 y SEP-31 en desarrollo) → CTA. Se quitaron "Qué vas a integrar" (era la misma sección de /anchor) y "Cómo empezar" (repetía los caminos). Las secciones §5.1 a §5.5 de este documento ya no reflejan eso.

> **Reestructura de /tokenizacion (29/09):** cada cosa se dice una vez. Hero sin chips: "Conectá activos del mundo real con trazabilidad de punta a punta, verificable on-chain. Hoy es un SDK temprano, no un producto terminado." (el estado honesto vive solo ahí). "Qué es hoy" pasó a **Cómo funciona** ("Del activo real al token"): un solo párrafo (activo → token en Stellar; con @lendara/sdk las condiciones se manejan mediante un servicio de escrow) y el diagrama; sin chips. Roadmap: la etapa 01 dice "Disponible hoy en npm". CTA: "Contanos qué activo querés conectar." Las secciones §3.1 a §3.3 de este documento ya no reflejan eso.

> **Reestructura de /anchor (29/09):** la página ahora es hero (sin chips) → Por qué ahora (fusiona "Estado actual": primicia, orden Costa Rica / Argentina, "Próximamente, sin fecha comprometida" y base en Anchor Platform) → Qué vas a integrar → Transferencia verificable (las tres afirmaciones se reemplazaron por una línea; el detalle lo dan los cuatro estados) → CTA. Se quitaron "Estado actual" y las chips del hero porque repetían el resto. El botón secundario del hero pasó a "Documentación del protocolo". Las secciones §2.1 a §2.5 de este documento ya no reflejan eso.

> **Reestructura del home (29/09, tarde):** el home de `/` ahora es: hero → Elegí por dónde empezar (Anchor y Tokenización) → Transferencia verificable (carrusel) → Más que un riel (3 pestañas: depósitos/retiros, conversión a USDC, estándares) → A quién le sirve el riel (formato del sitio base, 4 tarjetas) → Dónde va a operar el riel (mapa; orden **1 Costa Rica, 2 Argentina, 3 resto de Latinoamérica**) → FAQ → CTA. Se quitaron del home por repetitivos: franja de prueba, "Un riel listo para crecer", estadísticas y la columna "Transferencia verificable" de las columnas. Las secciones §1.2, §1.4, §1.7 y parte de §1.3 y §1.6 de este documento ya no están en el home. Además, el orden de países en los textos pasó a Costa Rica primero.

> **Cambios posteriores a este inventario (29/09):** (1) se quitó **Trustless Work** de todo el sitio (decisión del equipo por recomendación legal); el escrow se menciona sin proveedor ("servicio de escrow"); (2) se eliminaron los **guiones largos (—)** del texto visible de `/` (comas, puntos o dos puntos); (3) el hero del home ya no lleva la etiqueta "Lendara" sobre el titular; (4) chips y textos de Tokenización ajustados: "Verificable on-chain" reemplaza a "Custodia: Trustless Work". Donde este documento todavía muestre guiones largos o "Trustless Work", el código manda: leer los archivos indicados.

Inventario de copy de las siete páginas del sitio, sección por sección, para ajustar tono y limpiar malas prácticas.

**Cómo leerlo**

| Marca | Significa |
|---|---|
| **[A]** | Texto ya aprobado en el sitio actual o en `handoff/` (`CONTENT-anchor.md`, `UseCases.tsx`, `Faq.tsx`, etc.). |
| **[N]** | Texto nuevo, redactado para el sitio. Es el que más conviene revisar. |
| **[R]** | Estructura tomada de la referencia (Ridivi), con texto propio. |
| ⚠ | Punto a revisar: afirmación difícil de sostener, dato de ejemplo, o práctica dudosa. |

**Archivo de cada texto:** entre paréntesis, el componente donde vive, para editarlo directo.

---

## 0. Piezas compartidas

### Nav (`Nav.tsx`)
- Logo: **Lendara**
- **Producto** ▾ → **Anchor** (*Riel ARS · CRC ↔ USDC*) · **Tokenización** (*SDK temprano*)
- **Soluciones** · **Developers** · **Nosotros**
- Botón: **Hablemos**
- Menú móvil: etiquetas *Producto* / *Más*, botones "Abrir menú" / "Cerrar menú" (accesibilidad).

### CTA final (`Cta.tsx`) — cambia según la página
| Página | Titular | Línea de apoyo | Botón |
|---|---|---|---|
| Home, Anchor, Developers, Nosotros | ¿Querés integrar **el riel?** [A] | Para equipos que necesitan control y visibilidad en cada movimiento. [N] | Hablemos de integración |
| Tokenización | ¿Querés probar **el SDK?** [A] | Hoy es un prototipo: contanos qué activo querés conectar. [N] | Hablemos [A] |
| Soluciones | ¿Tu caso no está **en la lista?** [A] | Escribinos igual y vemos si el riel encaja con tu negocio. [N] | Escribinos igual [A] |
| Contacto | *(no aparece)* | | |

⚠ La referencia dice "eficiencia, control y **seguridad**". Quité "seguridad" porque no está confirmada.

### Footer (`Footer.tsx`)
- Frase: Infraestructura financiera B2B para Latinoamérica sobre Stellar. [A]
- Email: lendaraprotocol@gmail.com
- **Producto:** Anchor · Tokenización
- **Developers:** Documentación · npm · Guía para developers
- **Compañía:** Soluciones · Nosotros · Contacto
- Barra inferior: © 2026 Lendara. Todos los derechos reservados. · Construido sobre Stellar.
- Wordmark decorativo: LENDARA

⚠ Sin redes, sin GitHub y sin páginas legales (términos, privacidad): todavía no existen.

---

## 1. Home — `/`

### 1.1 Hero (`app/page.tsx`)
- Etiqueta: Lendara
- Titular: Infraestructura financiera para **Latinoamérica.** [A]
- Subtítulo: Anchor conecta pesos y colones con USDC. Tokenización lleva activos reales a la red. Dos herramientas, la misma infraestructura. [A]
- Botones: **Hablemos de integración** · **Documentación técnica**
- Chips: Riel ARS ↔ USDC · Riel CRC ↔ USDC · Construido sobre Stellar · Próximamente

### 1.2 Franja de prueba (`AltProofStrip.tsx`) — RETIRADA (archivo eliminado; solo referencia histórica)
Stellar · ARS ↔ USDC · Trustless Work · CRC ↔ USDC · Argentina · Costa Rica

⚠ Presentada como "prueba" pero solo lista red, pares y países. No hay clientes ni partners de producción.

### 1.3 Integrá, simplificá y verificá (`Integrate.tsx`) [R]
- Titular: Integrá, simplificá y **verificá** cada movimiento. [N]
- **Columna 1 — etiqueta *Anchor***
  - Título: Un riel, no un proyecto de integración [N]
  - Texto: Un endpoint SEP-24/SEP-31, en desarrollo, para depositar y retirar ARS y CRC contra USDC. Vos ponés la wallet o la app; Lendara pondrá el riel con el banco. [A, ajustado]
  - Link: Ver Anchor
  - Ficha: *Qué vas a integrar* → Depósitos ARS / CRC · Retiros ARS / CRC · Conversión a USDC · Diseñado sobre SEP-24 · Diseñado sobre SEP-31 [A, ajustado]
- **Columna 2 — etiqueta *Transferencia verificable***
  - Título: Sabés dónde está tu plata, siempre [A]
  - Texto: Cotización que no cambia entre que pedís y confirmás, y estado real de cada transferencia hasta que el banco recibió. [A]
  - Link: Cómo funciona
  - Ficha: Transferencia · 1.250,00 USDC · pasos *Cotización congelada / Procesando en Stellar / Confirmada por el banco* · "Ejemplo ilustrativo"
- **Columna 3 — etiqueta *Tokenización***
  - Título: Activos reales, trazables [N]
  - Texto: Un SDK temprano para conectar activos del mundo real con trazabilidad de punta a punta, vía Trustless Work. Hoy prototipo, no un producto terminado. [A]
  - Link: Ver Tokenización
  - Ficha: Activo real → Custodia: Trustless Work · Trazabilidad: On-chain · Herramienta: @lendara/sdk · Estado: SDK · Prototipo

⚠ "Un riel, no un proyecto de integración" es un eslogan mío, comparativo e implícito.

### 1.4 Ecosistema (`AltEcosystem.tsx`) — RETIRADA (archivo eliminado; solo referencia histórica)
- Titular: Un riel listo para **crecer** con vos. [N]
- **01 Estado real** — Seguí cada transferencia con su estado verdadero, hasta que el banco recibió — nunca un silencio preguntándote si llegó. [A]
- **02 Integración estándar** — Estamos construyendo un endpoint SEP-24/SEP-31 de Stellar. Vos ponés la wallet o la app; no vas a tener que construir el riel desde cero. [A, ajustado]
- **03 Cotización que no cambia** — El precio que ves cuando pedís es el que confirmás. Sin sorpresas entre un paso y el otro. [A]

⚠ "Listo para crecer" sugiere un producto operativo; hoy todo es "Próximamente".

### 1.5 Carrusel (`Carousel.tsx`) [R]
- Titular: Sabés dónde está tu plata, **siempre.** [A]
- Subtítulo: Cuatro estados, todos visibles. Así se ve una Transferencia Verificable de Lendara Anchor. [N]
- Estados y leyendas:
  1. **Pendiente** — *Cotización congelada:* El precio que ves al pedir es el que confirmás.
  2. **Procesando** — *Estado real, en camino:* Ves en qué paso está, no una rueda de carga genérica.
  3. **Completada** — *Confirmada por el banco:* Se marca completa cuando el banco recibió, no antes.
  4. **Error** — *Si algo falla, lo ves:* Un error claro y visible en vez de un silencio. · Mensaje: El banco no pudo confirmar la operación.
- En cada tarjeta: 1.250,00 USDC · Cotización (Congelada / Sin ejecutar) · Red: Stellar · Destino: Cuenta bancaria · Hash (—, "Generando…", 9f3a…c71b) · "Ver en explorador · próximamente" · "Ejemplo ilustrativo"

⚠ Monto, hash y "Cuenta bancaria" son datos de muestra.

### 1.6 Plataforma (`Platform.tsx`) [R]
- Titular: Más que un riel, una base para **crecer** [N]
- Texto: Empezamos por pesos y colones contra USDC, con la misma infraestructura para Argentina y Costa Rica. [N]
- Botón: Hablemos de integración
- Pestañas:
  1. **Depósitos y retiros ARS / CRC** — Entrada y salida de pesos y colones contra USDC. Vos ponés la wallet o la app; Lendara pondrá el riel con el banco. · Ficha *Riel*: Monedas locales ARS · CRC / Moneda de la red USDC / Operaciones Depósito · Retiro / Contraparte Banco
  2. **Cotización que no cambia** — El precio que ves cuando pedís es el que confirmás. Sin sorpresas entre un paso y el otro. · Ficha *Cotización*: Pares ARS ↔ USDC · CRC ↔ USDC / Estado Congelada / Vigencia Hasta confirmar
  3. **Estado real de cada transferencia** — Sabés en qué paso está y cuándo el banco recibió. Nunca un silencio preguntándote si llegó. · Ficha *Estados*: Pendiente / Procesando / Completada / Error, siempre visible
  4. **Estándares de Stellar** — Estamos construyendo endpoints SEP-24 y SEP-31 sobre Stellar Anchor Platform, pensados para integrar con una wallet o app compatible. · Ficha *Integración*: Diseñado sobre SEP-24 · SEP-31 / Stellar / Anchor Platform / En desarrollo
- Cada ficha: "Ejemplo ilustrativo"

### 1.7 Estadísticas (`AltStats.tsx`) — RETIRADA (archivo eliminado; solo referencia histórica)
- Titular: Lo que ya está definido [N]
- Texto: Todavía no hay volumen que mostrar: estas son las decisiones cerradas. Cuando existan cifras reales de operación, las reemplazan. [N]
- **02 Países** — Argentina y Costa Rica, con la misma infraestructura desde el día uno.
- **04 Estados visibles** — Pendiente, procesando, completada o error: cada transferencia dice dónde está.
- **01 Red** — Stellar, sobre Anchor Platform, con SEP-24 y SEP-31 como base del diseño.

⚠ Son datos de diseño, no métricas. "Desde el día uno" promete que ambos países estarán desde el inicio.

### 1.8 FAQ (`Faq.tsx`) [R]
- Titular: Todas las preguntas, en **un solo lugar.** · Botón: ¿Otra duda? Hablemos
1. **¿Qué es Lendara Anchor?** — El riel ARS↔USDC y CRC↔USDC que tu fintech integra por atrás, sin construir la conexión bancaria desde cero. Un endpoint SEP-24/SEP-31 (estándar Stellar), en desarrollo: vos ponés la wallet o la app, Lendara pondrá el riel con el banco. [A, ajustado]
2. **¿En qué estado está hoy?** — En desarrollo. Próximamente en Argentina y Costa Rica. Construido sobre Anchor Platform de Stellar Development Foundation. [A]
3. **¿Cómo se integra?** — Cuando esté disponible, con un solo endpoint SEP-24/SEP-31: abrirás el flujo de depósito o retiro y leerás el estado de la transferencia. No vas a tener que mantener una conexión bancaria propia. [A, ajustado]
4. **¿Qué es Lendara Tokenización?** — El otro módulo de la infraestructura: activos reales (RWA) tokenizados con Trustless Work. Hoy es un SDK temprano (@lendara/sdk) — prototipo, no un producto terminado. [A]
5. **¿A quién está dirigido?** — Es infraestructura B2B: lo integra otra empresa que necesita el riel — billeteras digitales, fintechs y neobancos, plataformas de nómina, tesorerías regionales — no una persona moviendo su propia plata. [A]
6. **¿Qué es USDC?** — Una stablecoin: un activo digital pensado para mantener el valor de un dólar. Anchor la usa como la moneda de la red a la que se convierten los pesos y los colones. [N]
7. **¿Cómo puedo empezar?** — Escribinos desde Contacto y contanos tu caso: qué wallet o app tenés y qué operación necesitás resolver. Con eso vemos si encaja y cómo integrarlo. [N]

⚠ Respuesta 3: dice "con un solo endpoint" y "leés el estado", pero el snippet real no existe todavía.
⚠ Respuesta 7: "vemos si encaja" es un compromiso suave de respuesta.

---

## 2. Anchor — `/anchor`

### 2.1 Hero (`app/anchor/page.tsx`) [A]
- Etiqueta: Lendara Anchor
- Titular: El riel ARS↔USDC y CRC↔USDC que tu fintech no tiene que construir **desde cero.**
- Subtítulo: Cotización que no cambia entre que pedís y confirmás. Estado real de cada transferencia — nunca un silencio preguntándote si llegó.
- Botones: Hablemos de integración · Documentación técnica
- Chips: El primer anchor de Stellar con colones costarricenses · Cotización congelada · Sobre Stellar Anchor Platform · Próximamente en Argentina y Costa Rica

⚠ "El primer anchor…" es una afirmación de primicia que el equipo aprobó, pero no es verificable hoy.

### 2.2 Por qué ahora (`AnchorWhyNow.tsx`) [A]
- Etiqueta: Por qué ahora
- Titular: El primer anchor de Stellar con **colones** costarricenses.
- Texto: Misma infraestructura, dos países.
- Tarjetas: **AR · Argentina** (ARS ↔ USDC) y **CR · Costa Rica** (CRC ↔ USDC), ambas con etiqueta *Próximamente*.

### 2.3 Qué vas a integrar (`AnchorIntegrate.tsx`) [A, ajustado el 29/09]
- Etiqueta: Integración · Titular: Qué **integrás**
- Texto: Un endpoint SEP-24/SEP-31 (estándar Stellar), en desarrollo, para depositar y retirar ARS y CRC contra USDC. Vos ponés la wallet o la app; Lendara pondrá el riel con el banco.
- Chips: Depósitos ARS/CRC · Retiros ARS/CRC · Conversión a USDC · Diseñado sobre SEP-24 · Diseñado sobre SEP-31
- Botón: Ver la documentación
- Diagrama: **Tu wallet o app** (*Vos ponés*) → **Lendara Anchor** (*SEP-24 · SEP-31*) → **Banco** (*Lendara pondrá*) [N]

⚠ Falta el snippet de código real (pendiente del equipo técnico); no se inventó.

### 2.4 Transferencia verificable (`AnchorTransfer.tsx`) [A]
- Etiqueta: Transferencia verificable · Titular: Sabés dónde está tu plata, **siempre**
- Puntos:
  - Cotización congelada, no una promesa que cambia al confirmar.
  - Estado en tiempo real, no una rueda de carga genérica.
  - Confirmación cuando el banco recibió, no cuando nosotros creemos que sí.
- Selector: Pendiente · Procesando · Completada · Error
- Notas del demo: "Demo avanzando sola — tocá un estado para pausarla." / "Demo con datos de ejemplo, no una transferencia real."
- Estados:
  - **Pendiente:** Cotización congelada — esperando confirmación de la wallet.
  - **Procesando:** En camino por Stellar — esperando que el banco confirme la recepción.
  - **Completada:** El banco confirmó la recepción. Fondos disponibles.
  - **Error:** No se pudo completar — la cotización expiró o hubo un problema con el banco.
- Tarjeta: 1.250,00 USDC · Red: Stellar · Destino: Cuenta bancaria ····4821 · Hash a3f9c1…02b7e4 · "Ver en explorador · próximamente" · "Ejemplo ilustrativo"

✔ Resuelto el 29/09: el destino ya no nombra un banco real ("Cuenta bancaria ····4821") y el monto usa formato AR/CR (`1.250,00 USDC`) en todo el sitio.

### 2.5 Estado actual (`AnchorStatus.tsx`) — RETIRADA (integrada en "Por qué ahora"; archivo eliminado)
- Etiqueta: Estado actual · Titular: Próximamente en Argentina y Costa Rica.
- Texto: Construido sobre Anchor Platform de Stellar Development Foundation.

---

## 3. Tokenización — `/tokenizacion`

### 3.1 Hero [A]
- Etiqueta: Lendara Tokenización
- Titular: Activos reales, siempre **verificables.**
- Subtítulo: Conectá activos del mundo real con trazabilidad de punta a punta — verificable on-chain vía Trustless Work y @lendara/sdk — hoy como SDK temprano, no como producto terminado.
- Botones: Ver el SDK en npm [N: en el sitio actual era "…en GitHub"] · Hablemos
- Chips: SDK · Prototipo · @lendara/sdk · Custodia: Trustless Work · No es un producto terminado

⚠ Pendiente del equipo: si el SDK está "en pausa hasta la Fase 0" (`lendara-inventario.md`), este copy queda desactualizado.
⚠ "Custodia: Trustless Work": confirmar que "custodia" es el término correcto.

### 3.2 Qué es hoy (`TokenToday.tsx`)
- Etiqueta: Qué es hoy · Titular: Del activo real al token, **verificable** [N]
- Texto 1: Tokenización convierte un activo real en un token sobre Stellar, verificable on-chain. `@lendara/sdk` usa Trustless Work para manejar las condiciones del acuerdo entre las partes. [A]
- Texto 2: Hoy es un prototipo: la base técnica ya existe, pero todavía no es una herramienta completa — eso es lo que viene después. [A]
- Chips: SDK · Prototipo · @lendara/sdk · Trustless Work
- Diagrama: **Activo real** (RWA) → **Token en Stellar** (On-chain) → **Trustless Work** (Condiciones) [N]

### 3.3 Qué viene (`TokenRoadmap.tsx`) [A]
- Etiqueta: Roadmap · Titular: Qué viene
- **01 · Hoy — SDK temprano:** @lendara/sdk, disponible hoy como prototipo.
- **02 · Después — Herramienta completa:** Dashboard, más tipos de activos, más integraciones.
- **03 · Después — Mismo riel que Anchor:** El activo tokenizado se mueve por la misma infraestructura.

---

## 4. Soluciones — `/soluciones`

### 4.1 Hero (`app/soluciones/page.tsx`) [N]
- Etiqueta: Soluciones
- Titular: Infraestructura para quienes **construyen finanzas.**
- Subtítulo: Lendara la integra otra empresa: no es una app para mover tu propia plata. Elegí el camino que se parece a tu negocio.
- Botones: Hablemos de integración · Ver Anchor
- Chips: Billeteras digitales · Fintechs y neobancos · Nómina y tesorerías · Activos reales

### 4.2 Segmentos (`SolSegments.tsx`) [A]
- Etiqueta: Segmentos · Titular: A quién le sirve **el riel**
- Texto: Anchor es infraestructura B2B: la integra otra empresa que necesita el riel, no una persona moviendo su propia plata.
- **Billeteras digitales** — Sumá compra y venta de saldo digital contra la cuenta bancaria de siempre de tus usuarios.
- **Fintechs y neobancos** — Agregá el riel ARS/CRC ↔ USDC a tu producto sin construir la conexión bancaria desde cero.
- **Plataformas de nómina** — Liquidá pagos a equipos remotos en moneda local con el mismo riel.
- **Tesorerías regionales** — Mové fondos entre Argentina y Costa Rica sin pasar por bancos corresponsales lentos.
- Etiqueta en cada tarjeta: Usa Anchor [N]
- Nota al pie: Son los segmentos para los que está pensado el riel. Todavía no hay casos en producción. [N]

⚠ "sin pasar por bancos corresponsales lentos" es una comparación implícita con alternativas.
✔ Resuelto el 29/09: los cuatro segmentos usan imperativo voseante ("Sumá / Agregá / Liquidá / Mové").

### 4.3 Tokenización (`SolTokenStrip`) [N]
- Etiqueta: Tokenización · Titular: Y para empresas con **activos reales**
- Texto: Conectá activos del mundo real con trazabilidad de punta a punta. Hoy es un SDK temprano, no un producto terminado. · Botón: Ver Tokenización

---

## 5. Developers — `/developers`

### 5.1 Hero [N]
- Etiqueta: Developers · Titular: Construí sobre **el riel.**
- Subtítulo: Estamos construyendo un endpoint SEP-24/SEP-31 (estándar Stellar) para depositar y retirar contra USDC. Hoy podés leer la documentación del protocolo y probar el SDK de Tokenización, disponible en npm como prototipo.
- Botones: Ver la documentación · Ver el SDK en npm
- Chips: Documentación en GitBook · SDK de Tokenización en npm · Endpoint SEP-24/SEP-31 en desarrollo

### 5.2 Tres caminos (`DevSections.tsx`) [N]
- Etiqueta: Para empezar · Titular: Tres caminos para **integrar**
- **Documentación** — La documentación del protocolo, en GitBook. → Ver la documentación
- **SDK de Tokenización** — @lendara/sdk, publicado en npm. Hoy es un prototipo y es el de Tokenización, no el de Anchor. → Ver el SDK en npm
- **Sandbox y estado** — Un entorno de pruebas y el estado del servicio en tiempo real. → *Próximamente*

### 5.3 Qué integrás
Igual que Anchor §2.3.

### 5.4 Estado de los endpoints [A]
- Etiqueta: Estado · Titular: Estado de los **endpoints**
- **SEP-24** · Depósito y retiro · En desarrollo
- **SEP-31** · Transferencia directa · En desarrollo
- Nota: Todavía no se puede integrar en producción.

### 5.5 Cómo empezar [N]
- Etiqueta: Cómo empezar · Titular: Tres pasos, y **arrancás a probar**
- **01 Leé la documentación** — Empezá por el GitBook del protocolo. → Abrir
- **02 Instalá el SDK de Tokenización** — Es un prototipo: probalo y contanos qué falta. Para el endpoint de Anchor todavía no hay SDK. · `npm install @lendara/sdk`
- **03 Escribinos** — Coordinamos la integración con vos. → Ir a Contacto

✔ Verificado el 29/09: `npm install @lendara/sdk` instala sin errores (0.1.0, MIT). ⚠ Pero ese paquete es el SDK de **Tokenización** (vault, token-factory, plantillas; depende de Trustless Work) y no expone SEP-24/31. Pendiente del equipo: publicar una versión sin la referencia a Trustless Work y con un README pensado para npm (hoy explica cómo clonar el repo).
✔ Resuelto el 29/09: "Sin vueltas" (cliché) se reemplazó por "y arrancás a probar".
⚠ Paso 3: implica que el equipo coordina integraciones; confirmar.

---

## 6. Nosotros — `/nosotros`

### 6.1 Hero [N]
- Etiqueta: Nosotros
- Titular: Infraestructura que **se puede verificar.**
- Subtítulo: Lendara construye infraestructura financiera B2B para Latinoamérica sobre Stellar. Empezamos por un riel entre monedas locales y USDC, y por un SDK para tokenizar activos reales.
- Botones: Hablemos · Ver los productos
- Chips: Sobre Stellar · Transparencia verificable · Abierto por diseño · Interoperabilidad sobre reinvención

⚠ La página **solo tiene hero** (sin secciones debajo) y ningún texto sobre el equipo, propósito o pilares.
⚠ Los chips son valores del brand book que el inventario marca como "pendiente de confirmar que se aplicaron".

---

## 7. Contacto — `/contacto`

### 7.1 Hero [N]
- Etiqueta: Contacto · Titular: Hablemos de **integración.**
- Subtítulo: Contanos qué necesitás integrar y te respondemos por correo.
- Botones: Completar el formulario · Escribir un email
- Chips: lendaraprotocol@gmail.com · Argentina · Costa Rica

### 7.2 Formulario (`ContactForm.tsx`) [R]
- Titular: Escribinos
- Texto: Cuanto más nos cuentes de tu caso, mejor llegamos a la primera respuesta.
- Campo *Email:* lendaraprotocol@gmail.com
- **Razón de contacto:** Integrar Anchor (ARS / CRC ↔ USDC) · Tokenización de activos · Alianzas · Soporte · Otro
- Campos: Nombre completo · Correo electrónico · Empresa · Sitio web o LinkedIn de la empresa
- **¿Cómo supiste de nosotros?:** Referido · Evento / conferencia · Búsqueda en Google · Otro
- Campo: Contanos sobre tu necesidad
- Botón: Enviar
- Mensaje tras enviar: Se abrió tu cliente de correo con el mensaje listo para enviar.

⚠ El envío no es real: abre un `mailto:`. Falta decidir el destino (servicio de formularios, email, WhatsApp).
✔ Resuelto el 29/09: se quitó "Redes sociales" de "¿Cómo supiste de nosotros?" (las cuentas no existen según el inventario). Queda un TODO en `ContactForm.tsx` para reponerla cuando se creen.
⚠ "Soporte" como razón de contacto, aunque no hay producto en uso que soportar.

---

## 8. Puntos transversales para revisar

**Tono y consistencia**
1. **Voseo:** el sitio usa "vos" (*Seguí, Sumá, Integrá*). Revisar que todo sea coherente y que no se mezcle con imperativo neutro (*Ver, Conocer*) ni con "tú".
2. **Titulares en mayúsculas (Bebas Neue):** los acentos y la "¿" funcionan, pero conviene leer cada titular en mayúsculas para ver que no se lea gritado.
3. **Guiones largos (—):** hay muchos en las frases aprobadas. Es un rasgo de estilo marcado; decidir si se mantiene.
4. **"Próximamente":** ~~aparecía decenas de veces~~ — reducido el 29/09 en `/`. Queda como mensaje fuerte en un lugar por página: Home (chip del hero + FAQ 2), Anchor ("Estado actual"), Developers (tarjeta "Sandbox y estado"). Se quitó de los chips del hero de Anchor y Developers, de las tarjetas de país en "Por qué ahora" y del "Ver en explorador · próximamente" de las tarjetas de transferencia.

**Afirmaciones que conviene sostener o quitar** (`BRAND.md`, "reglas de honestidad")
5. **"El primer anchor…":** afirmación de primicia, aprobada pero no verificable.
6. ~~"Nunca un silencio de 40 minutos"~~ — resuelto: se quitó la cifra en todo el sitio (no había fuente).
7. **"Sin sorpresas", "Sabés dónde está tu plata, siempre", "Listo para crecer":** absolutos que prometen más de lo que hoy opera.
8. ~~"Estándar SEP-24 / SEP-31" como capacidad ya lograda~~ — resuelto el 29/09: el endpoint figura "en desarrollo" en todo el sitio ("Diseñado sobre SEP-24/31", "Lendara pondrá…"). "En desarrollo" = estado del producto; "Próximamente" = disponibilidad en AR/CR.
9. **"Custodia":** usada para Trustless Work; confirmar el término.

**Datos de ejemplo**
10. **1.250,00 USDC, hash 9f3a…c71b / a3f9c1…02b7e4, "Cuenta bancaria", "Banco de Costa Rica ····4821":** todos ilustrativos y rotulados. Resuelto el 29/09: ya no se nombra un banco real y el monto tiene un solo formato (`1.250,00 USDC`).

**Estructura**
11. **Nosotros** está vacía (solo hero) y **Soluciones/Developers** dependen de contenido que el equipo aún no ha confirmado.
12. **Recursos** no existe (no hay contenido editorial real).
13. **Sin páginas legales, redes ni GitHub** en el footer, por diseño.

**Copy [N] a priorizar para revisión** (lo redacté yo, sin aprobación previa)
- Home: titulares de §1.3, §1.4, §1.6, §1.7; leyenda del carrusel; FAQ 6 y 7.
- Soluciones: hero y franja de Tokenización; etiqueta "Usa Anchor".
- Developers: todo (hero, tres caminos, cómo empezar).
- Nosotros y Contacto: todo.
- CTA: las tres líneas de apoyo.
