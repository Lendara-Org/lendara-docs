# Anchor: paneles y sandbox (plantilla de diseño para Anouk)

Fecha: 30 de septiembre de 2026. Diseño en Figma, página **Anchor · Sandbox** (archivo `Ul77GDp74mIW5i7ZPEHGl6`). Es una **plantilla**: todos los datos son de ejemplo y están rotulados como tales. No hay métricas reales.

**Decisión (30/09, Karen):** son **dos paneles separados**. El panel interno (operación de Lendara) es aparte del panel que ve quien integra.

## 1. Qué se investigó y de dónde sale
| Fuente | Qué aporta |
|---|---|
| SEP-24 (stellar-protocol, `sep-0024.md`) | Estados de una transacción (`incomplete`, `pending_user_transfer_start`, `pending_anchor`, `pending_stellar`, `pending_external`, `on_hold`, `completed`, `refunded`, `expired`, `error`, `too_small`, `too_large`…), campos del registro (`id`, `kind`, `status`, `amount_in/out`, `fee_details`, `started_at`, `completed_at`, `stellar_transaction_id`, `external_transaction_id`) y endpoints. |
| SEP-31 (`sep-0031.md`) | Estados del pago entre anchors y `callback` para avisos de cambio de estado. |
| Stellar Anchor Platform (documentación) | SEP-1, 6, 10, 12 (KYC), 24, 31, 38 (cotizaciones); ciclo de vida de la transacción con webhooks. |
| Documentación pública de Stripe, Square y otros (modo de prueba) | Patrones de sandbox: entorno aislado, aviso visible de modo de prueba, filtro de transacciones de prueba, reintento de webhooks. |

**Límite:** se revisó documentación pública. No se entró a paneles de terceros por dentro, así que los patrones de pantalla son criterio de diseño, no una copia de ningún producto.

## 2. Panel de integradores (lo que ve quien integra)
Escritorio 1440 × 900, sección "Panel de integradores · Escritorio". Cada integrador ve solo lo suyo.
1. **Resumen:** indicadores, transacciones recientes y estado de los endpoints (SEP-24 y SEP-31 "en desarrollo", igual que el sitio).
2. **Transacciones:** filtros, búsqueda por ID o hash, tabla.
3. **Detalle de transacción:** monto, estado, datos, línea de tiempo, acciones de sandbox (simular estado, reenviar webhook) y respuesta de la API.
4. **Cotizaciones** (consulta): pares, mínimo, máximo, comisión; se congela hasta confirmar.
5. **Desarrolladores:** claves de sandbox, webhook con eventos y registro de eventos.

**Flujo interactivo SEP-24 (móvil 390 × 844, sección "Flujo SEP-24 · Móvil"):** lo que ve el usuario final dentro de la wallet del integrador: monto, verificación, confirmar, estado.

## 3. Panel interno (operación de Lendara)
Escritorio 1440 × 900, sección "Panel interno · Escritorio". Barra lateral propia, etiqueta INTERNO y aviso "Solo personal autorizado".
1. **Resumen operativo:** qué requiere atención y estado de los servicios (SEP-24/31 en desarrollo, bancos de Costa Rica y Argentina sin conectar, red en sandbox).
2. **Cola de revisión:** transferencias y clientes que esperan una decisión (aprobar o rechazar); cada decisión queda registrada con quién y cuándo.
3. **Clientes (SEP-12, KYC):** estado de verificación por integrador y documentos.
4. **Cotizaciones y límites:** edición de cotización de referencia, comisión, mínimo y máximo por par, con historial de cambios.
5. **Liquidez y conciliación:** saldos (USDC en Stellar, CRC y ARS en cuenta bancaria) y conciliación con el banco. Una diferencia pasa a la cola de revisión.
6. **Integradores:** cuentas, entorno (todas en sandbox), estado y webhook.

Falta una pantalla **Transacciones** interna (la barra lateral ya tiene el ítem): sería la tabla del integrador más la columna "Integrador".

## 4. Decisiones de diseño (valen para los dos)
- **Un solo mensaje de entorno:** el de integradores lleva banner "Estás en sandbox" (deep wine) y etiqueta SANDBOX; el interno lleva banner gris y etiqueta INTERNO.
- **Estados con forma y texto, no solo color.** La paleta no tiene verde: Completada = fondo Ink con tilde; Procesando = contorno Ink con punto crimson; Pendiente = contorno gris; Error = `--color-error`; En revisión = deep wine; Vencida = gris. Los nombres coinciden con los cuatro estados de Transferencia Verificable.
- **Crimson solo como acento** (ítem activo, paso actual); el error nunca usa crimson.
- **Tipografía:** Bebas Neue para títulos, Inter para la interfaz, JetBrains Mono para IDs, montos, hashes y estados.
- **Componentes:** `Panel/StatusPill` (6 variantes), `Panel/Kpi`, `Panel/Sidebar (integradores)` (4 variantes), `Panel/Sidebar (interno)` (7 variantes). Estilos `panel/*`.

## 5. Qué decide Anouk (no se inventó)
- Mapear los estados reales de SEP-24 a los seis del panel (por ejemplo `pending_user` o `pending_trust` necesitan una variante propia).
- Campos finales del registro, nombres de eventos de webhook y formato de las claves.
- Qué pantallas entran en la primera entrega del sandbox (probablemente el panel de integradores y, del interno, la cola de revisión).
- Valores reales de cotización, mínimos, máximos y comisiones (hoy están en 0,00).
- Roles y permisos del panel interno (quién aprueba, quién edita límites).
