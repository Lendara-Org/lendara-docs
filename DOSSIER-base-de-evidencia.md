# Lendara: base de evidencia de las decisiones

Estado: 30 de septiembre de 2026. Punto de partida: **la paleta sistematizada y el producto actual**. Las versiones anteriores de marca y producto quedaron fuera a propósito. La base del análisis externo está en `BENCHMARK-tono-ux-vision.md`; este documento recoge **las decisiones propias** y su respaldo.

## 0. Cómo leerlo
| Etiqueta | Significa |
|---|---|
| **DOC** | Está escrito en un documento del repo, con fuente citable. |
| **SES** | Se decidió en la sesión de trabajo del 29 y 30/09/2026 (queda en los cambios del código). |
| **INF** | Inferencia razonable, **no** una decisión documentada. |
| **FALTA** | Importa, pero no hay evidencia a mano (ver sección 4). |

## 1. Punto de partida
- **Producto (DOC):** Lendara es infraestructura financiera B2B para Latinoamérica sobre Stellar. **Anchor** (riel CRC/ARS ↔ USDC, en desarrollo) y **Tokenización** (SDK temprano, prototipo). Lo integra otra empresa; no es una app para mover la propia plata.
- **Diferencial (DOC):** la "ejecución transparente": cotización congelada y estado visible de cada transferencia (Pendiente, Procesando, Completada, Error). El estudio que lo valida no está a mano (P-01).
- **Paleta sistematizada (DOC):** Ink `#121621`, Paper `#F6F4F4`, Gray `#686868`, Crimson spark `#E22366` (acento puntual, nunca fondo grande), Deep wine `#7A1B3D` (superficies), Error `#D7473A` (separado de crimson). Quedó como variables (primitivas y semánticas) en el sistema de diseño.
- **Tipografía (DOC):** Bebas Neue (titulares y marca), Inter (lectura y UI), JetBrains Mono (datos, siempre con cifras tabulares).

## 2. Decisiones y su respaldo
| Id | Decisión | Por qué | Evidencia |
|---|---|---|---|
| D-01 | Tono **sobrio**, sin superlativos ni métricas inventadas. | El campo es aspiracional (14 de 16 lecturas); Lendara no tiene clientes, cifras ni certificaciones. | DOC (BRAND.md) + benchmark |
| D-02 | **Honestidad sobre el estado:** "En desarrollo" (producto) y "Próximamente" (disponibilidad por país); "diseñado sobre SEP-24/31", nunca "estándar SEP-24/31". | Una sola versión de la verdad. | DOC (CONTENT-anchor.md) |
| D-03 | **Reglas de honestidad:** sin cifras sin fuente; sin entidades reales en datos de ejemplo; sin nombrar competidores en el copy público; sin afirmar lo que no opera. | Credibilidad. | DOC (BRAND.md; contexto del equipo) |
| D-04 | "El primer anchor **de Stellar** con colones costarricenses": siempre con "de Stellar". | Ridivi ya convierte USDT/USDC ↔ colones en Costa Rica. | DOC (contexto del equipo) |
| D-05 | **Voseo** consistente y montos en formato regional (1.250,00 USDC). | Voz regional; casi ausente en la muestra. | DOC + SES |
| D-06 | **Paleta propia** fuera del azul/violeta de la categoría. | 14 de 19 sitios usan azul, índigo o violeta. | Benchmark (lectura visual) |
| D-07 | **Transferencia Verificable** como componente central (monto en mono tabular, hash, red, destino y cuatro estados; el error usa `--color-error`). | Es el diferencial y reemplaza a la prueba social que no hay. | DOC (BRAND.md) |
| D-08 | **Costa Rica primero**, luego Argentina, luego el resto. | Decisión del equipo el 29/09. El informe de research aporta un argumento compatible (Costa Rica es más rápida y barata para entrar); **el motivo no está documentado**. | SES. Motivo: INF (P-02) |
| D-09 | Estructura **minimalista con secciones libres** sobre Paper; cajas solo en bloques de color y piezas concretas; un mensaje por sección; un solo CTA ("Hablemos") y un nav corto. | El campo es sobrio arriba y denso abajo; se eligió quedarse con lo sobrio. | SES + benchmark |
| D-10 | **Motion sutil:** un solo momento orquestado en el hero, deriva leve al scrollear, capa esmerilada con movimiento, todo apagado con `prefers-reduced-motion`. | Principio de BRAND.md; ajustes pedidos en la sesión. | DOC + SES |
| D-11 | Se **quitó Trustless Work**; el escrow se menciona sin proveedor (nativo de Lendara o de un tercero, a resolver). | Recomendación de abogadas sobre la confianza del cliente. | SES |
| D-12 | **Sin guiones largos** en el texto visible. | "Se nota que son textos IA". | SES |
| D-13 | Sitio **bilingüe ES/EN** (español por defecto, misma URL). El inglés está sin aprobar. | Pedido de la usuaria. | SES |
| D-14 | **Isotipo rosa** en el nav y el footer; el nombre en Ink (nav) o Paper (footer). Cualquier otro uso, Ink o Paper. | Decisión de la usuaria el 29/09. | DOC (BRAND.md) |
| D-15 | Se eliminaron los clichés visuales (orbe con glow, puzzle curvo, vidrio saturado, flecha en todos los botones, eyebrows en cada sección). | Evitar el aspecto genérico de dev tool. | DOC (BRAND.md) |
| D-16 | Sistema de diseño en Figma con variables, estilos y componentes con variantes (escritorio y móvil). | Reutilizar para web, redes y presentaciones. | SES |

## 3. Afirmaciones: qué se puede y qué no
**Se puede afirmar (con respaldo):** el tono, el vocabulario y la visión dominantes del benchmark (con sus límites); las reglas de honestidad y dónde se aplican; la paleta y su uso; que el color de la categoría es azul/violeta (14 de 19); que el sitio se diseñó para no depender de prueba social inventada.

**No se puede afirmar todavía:**
- "El diferencial fue validado con usuarios": no hay datos (P-01).
- "Elegimos Costa Rica por el informe regulatorio": el informe lo apoya, pero la decisión no lo cita (P-02).
- Cifras del informe de research (capital mínimo, premios, plazos) como hechos propios: requieren validación legal.
- La historia de origen de Nosotros (P-06).
- "Ninguno de los sitios hace X": solo para lo que aparece en las 16 lecturas de la home.

## 4. Preguntas abiertas
- **P-01** ¿Qué investigación respalda la "ejecución transparente" como diferencial (entrevistas, pruebas de otros productos)? ¿Dónde está?
- **P-02** ¿Por qué Costa Rica primero? ¿Hubo un criterio además del informe?
- **P-03** ¿Con qué criterios se eligieron los 19 sitios del benchmark y quién los revisó?
- **P-04** ~~¿Se nombra a los competidores?~~ Resuelta el 30/09: sí, con los sitios por nombre, en una presentación de **uso interno del equipo**. Si sale afuera, revisar.
- **P-05** ~~Audiencia~~ Resuelta: equipo cerrado, en español.
- **P-06** Historia de origen de Nosotros: nombre y rol de Anouk, si se puede nombrar el proyecto de crowdfunding y el período, qué problema vio, por qué Argentina y Costa Rica; permisos.
- **P-07** Rol y forma de figurar de cada persona del equipo.
- **P-08** ¿Confirman la regla del isotipo rosa como definitiva?

## 5. Materiales citados que no están a mano
Recap completo del proyecto, documento estratégico de posicionamiento, guía de la hackathon (`Lendara_Protocol.md`), notas de charlas con mentores y el estudio de validación del diferencial.
