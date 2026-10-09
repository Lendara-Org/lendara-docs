# Copy aprobado — /anchor

Este es el copy validado tras varias iteraciones (se descartaron versiones anteriores por
inventar datos o mencionar competidores). Usar tal cual, o iterar el tono manteniendo las
mismas afirmaciones factuales — NO agregar cifras/certificaciones/nombres de partners nuevos
sin confirmarlo con el equipo primero.

## Hero

```
LENDARA ANCHOR

El riel ARS↔USDC y CRC↔USDC que tu fintech
no tiene que construir desde cero.

Cotización que no cambia entre que pedís y confirmás.
Estado real de cada transferencia — nunca un silencio
preguntándote si llegó.

El primer anchor de Stellar con colones costarricenses.

[Hablemos de integración]      Documentación técnica →

――――――――――――――――――――――――――――――――――
Construido sobre Stellar Anchor Platform. Testnet hoy,
Argentina y Costa Rica desde el día uno.
```

IMPORTANTE: "Testnet hoy" — confirmar con el equipo el estado real antes de publicar.
Si para el momento del build todavía no hay nada corriendo ni en testnet, cambiar a
lenguaje de futuro ("en construcción") en vez de afirmar que algo funciona.

## Sección "Por qué ahora"

```
POR QUÉ AHORA

El primer anchor de Stellar con colones costarricenses.
Argentina y Costa Rica, con la misma infraestructura.
```

## Sección "Qué vas a integrar"

Versión única de la verdad (decidida el 29/09/2026): el endpoint SEP-24/SEP-31
está EN DESARROLLO y todavía no se puede integrar en producción. "En desarrollo"
describe lo que es hoy el producto; "Próximamente" queda solo para la
disponibilidad en Argentina y Costa Rica. No usar "Estándar SEP-24/31" (implica
cumplimiento): usar "Diseñado sobre SEP-24/31".

```
QUÉ VAS A INTEGRAR

Un endpoint SEP-24/SEP-31 (estándar Stellar), en desarrollo, para
depositar y retirar ARS y CRC contra USDC. Vos ponés la wallet o la
app; Lendara pondrá el riel con el banco.

[bloque de código: ejemplo mínimo de integración — pedir al equipo
técnico el snippet real, no inventar una llamada de API que no existe]
```

## Sección "Transferencia Verificable" (el componente diferencial — máxima prioridad de build)

```
SABÉS DÓNDE ESTÁ TU PLATA, SIEMPRE

Cotización congelada, no una promesa que cambia al confirmar.
Estado en tiempo real, no una rueda de carga genérica.
Confirmación cuando el banco recibió, no cuando nosotros creemos que sí.
```

Ver el mockup de referencia en el brand board (tarjeta "Transferencia Completada",
1.250,00 USDC (formato AR/CR: punto de miles, coma decimal; el brand board lo muestra en formato US), hash de transacción, link a explorador) — construir este componente
como pieza real de UI, reutilizable, con estados: pendiente / procesando / completada / error
(error usa `--color-error`, nunca crimson-spark).

## Estado actual (sección honesta, sin inflar)

```
ESTADO ACTUAL

[Completar con el estado real al momento del build —
 testnet / mainnet / qué países / qué volumen de prueba]

Construido sobre Anchor Platform de Stellar Development Foundation.
```

## CTA final

```
[Hablemos de integración]
```

Pendiente de definir con el equipo: ¿el CTA lleva a un formulario, a un Calendly, o a un
mailto? No inventar el destino — confirmar antes de linkear.
