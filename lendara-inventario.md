# Lendara — Inventario de activos digitales y registro de cambios

Estado: 10 de septiembre de 2026. Este documento es distinto del recap estratégico (`lendara-recap-completo.md`) — acá va específicamente **dónde vive cada cosa hoy** y **qué se fue modificando** en el camino.

---

## 1. Dónde vive cada cosa hoy

| Plataforma | Qué hay ahí | Link / identificador |
|---|---|---|
| **Figma** | Archivo de diseño principal, incluye el brand book de Pomelli cargado como referencia | `figma.com/design/Ul77GDp74mIW5i7ZPEHGl6/Lendara` |
| **GitHub — repo de origen** | La guía de la hackathon Vendimia Tech, incluye `Lendara_Protocol.md` con la arquitectura completa del SDK | [BuenDia-Builders/stellar-guide-vendimia-tech](https://github.com/BuenDia-Builders/stellar-guide-vendimia-tech) |
| **npm** | El SDK publicado | `@lendara/sdk` |
| **GitBook** | Documentación del protocolo | `lendaraprotocol.gitbook.io/lendara` |
| **Telegram** | Grupo de equipo (Buen Día Builders / BdB) — uso interno, no de cara al público | Sin link público |
| **Pomelli** | Generación del brand book (logo, paleta, tipografía, voz de marca) — sesión de trabajo, no un repositorio persistente propio | `labs.google.com/pomelli` |
| **Google Stitch** | Generación de mockups de landing page (versión con referencia a fiberplane.com) | Sesión de trabajo, sin link persistente registrado |
| **Redes sociales (X, Discord, LinkedIn de empresa)** | **Todavía no creadas** — quedó definida la estructura (un solo handle, una sola marca) pero no se abrieron las cuentas | — |
| **Sitio web propio (landing pública)** | **Dos versiones ya en producción, no unificadas** — ver detalle abajo | `lendara-protocol.vercel.app` (inglés) y `lendaraprotocol.vercel.app` (español) |

**Lo que falta para que el inventario esté completo:** abrir las cuentas de redes bajo un único handle, y decidir el dominio del sitio (mencionamos `lendara.io` como ejemplo, pero no está confirmado si ya lo tienen registrado).

---

## 2. Herramientas usadas en el proceso, y para qué sirvió cada una

| Herramienta | Para qué se usó | Estado |
|---|---|---|
| Figma | Diseño y organización visual central | Activo |
| Pomelli (Google Labs) | Generar el Business DNA, logo, paleta, tipografía y brand book | Brand book generado, con 2 correcciones pendientes de aplicar (ver sección 3) |
| Google Stitch | Prototipo de landing page con referencias visuales (fiberplane.com) | Prototipo generado, textos ajustados, pendiente de pulir |
| Grok Imagine | Prompts armados para generar una imagen de un globo/red estilizada (referencia conceptual a tokenización) y su animación en loop | Prompts entregados, no confirmado si se corrieron |
| ChatGPT (generación de imágenes) | 4 prompts para fondos de sección tipo fiberplane, en la paleta de Lendara | Prompts entregados, no confirmado si se corrieron |
| npm | Publicación del SDK | `@lendara/sdk` ya publicado |
| GitBook | Hosting de la documentación técnica | Activo desde el origen del proyecto (hackathon) |

---

## 3. Registro de cambios (changelog)

### Logo / isotipo
- **v1 (original):** monograma "LD" — L en magenta con acabado glossy/bisel 3D, D en blanco con triángulo recortado en negativo, sobre fondo azul marino casi negro.
- **v2 (evolucionado vía Pomelli):** mismo concepto de monograma y triángulo negativo conservados, pero aplanado a flat design — sin degradados, sin brillos, sin sombras internas. Pendiente: confirmar a alta resolución si el triángulo sigue siendo espacio negativo real (transparente) o pasó a ser una forma sólida superpuesta.

### Paleta de colores
- **v1 (original, del logo):** magenta, blanco, azul marino oscuro.
- **v2 (definida por el equipo, "Option 2", vigente):**
  - `#0E100F` — Obsidian Black (fondo principal)
  - `#2D3A30` — verde oscuro (superficie secundaria) — *nota: en el brand book de Pomelli este color había quedado mal etiquetado como "Onyx Black" pese a ser verde; corrección pedida, pendiente de confirmar que se aplicó.*
  - `#BC6C25` — Toffee Brown / terracota (acento principal, reemplaza al magenta)
  - `#B4AD9E` — Warm Greige (texto secundario)
- Contraste WCAG verificado sobre esta paleta: todo pasa el estándar salvo terracota como texto de cuerpo sobre fondo verde (3.0:1, insuficiente) — usar terracota sobre verde solo en elementos grandes/íconos, no en texto chico.

### Tagline
- Se descartaron: *"No reemplazamos la infraestructura. La conectamos."* (el equipo lo consideró poco claro) y *"The backbone of real-world tokenization"* (descartada por sobreprometer y contradecir el posicionamiento de "conectamos, no somos indispensables").
- **Vigente:** *"Real infrastructure for real assets."*

### Brand book (Pomelli)
- Corrección pedida: reemplazar la sección de "Values" (que había quedado con texto genérico de agencia de diseño/consultoría) por valores reales del proyecto: interoperabilidad sobre reinvención, cumplimiento antes que velocidad, abierto por diseño, composición sobre control, transparencia verificable.
- Corrección pedida: renombrar el color `#2D3A30` de "Onyx Black" a algo que refleje que es verde.
- **Pendiente:** confirmar que ambas correcciones ya se aplicaron en la versión final del PDF/Figma.

### Producto / posicionamiento (el cambio más grande, no es solo visual)
- **v1:** SDK / dev tool para tokenización, construido para la hackathon Vendimia Tech.
- **v2 (post charla con Kaan):** capa de integración/wiring sobre infraestructura ya auditada (OZ + Trustless Work), con el flujo de suscripción y el Activity Reporter como diferencial propio.
- **v3 (documento estratégico de Elisa, vigente):** infraestructura operativa especializada para un solo tipo de activo + jurisdicción, validado con un design partner real antes de generalizar — el SDK/deployer/templates quedan en pausa hasta pasar la Fase 0.

### Landing page
- **v1:** mockup HTML armado a mano, combinando fold.money + ready.so + Wise + fiberplane.com con la paleta de Lendara.
- **v2:** prototipo en Stitch, usando fiberplane.com como referencia principal, con textos ajustados a la propuesta real de Lendara (Activity Reporter, templates sectoriales, etc.) — todavía en inglés, pendiente decidir si la versión pública arranca en español.

---

## 5. Los dos sitios ya en producción, sin unificar (hallazgo del 10/09)

| | `lendara-protocol.vercel.app` (EN) | `lendaraprotocol.vercel.app` (ES) |
|---|---|---|
| Audiencia | Developers, framing técnico global | Empresas con activos productivos, en Argentina |
| Modelo de negocio mostrado | No definido | **Ya resuelto en producción:** Self-serve / Con soporte / Enterprise |
| Regulación | No mencionada | FAQ explícito sobre CNV y **BCRA** (nuevo, no cubierto antes) |
| Video demo | No | Sí — [YouTube](https://www.youtube.com/watch?v=T2JcRoZGbi0) |
| Dominio previsto (meta-tag) | `lendaraprotocol.com` | — |
| Branding nuevo (Pomelli) | No aplicado | No aplicado (theme-color blanco, contradice la dirección oscura definida) |

**Pendiente confirmar:** quién armó cada una, cuál es más reciente, y si `lendaraprotocol.com` está registrado. Plan de unificación sugerido: usar la versión en español como base (más madura en modelo de negocio), rescatar el snippet técnico y el mockup de milestone de la versión en inglés como sección para developers, consolidar en un solo dominio, y aplicarle el brand book nuevo (hoy ninguna de las dos lo tiene).

## 6. Qué falta para que todo esté realmente "en un solo lugar"

1. Registrar el dominio del sitio (si no está hecho) y publicar la landing — hoy solo existe como mockup/prototipo, no en vivo.
2. Crear las cuentas de redes bajo un único handle (X, LinkedIn de empresa, Discord si aplica).
3. Consolidar los repos bajo un org de GitHub propio de Lendara, en vez de que el protocolo viva dentro del repo de la guía de la hackathon de Buen Día Builders.
4. Confirmar que las dos correcciones del brand book (valores y nombre de color) se aplicaron en la versión final.
6. Decidir si los prompts de imágenes (Grok, ChatGPT) se corrieron y, si es así, dónde se guardan los resultados — hoy solo existen como texto de prompt, no como archivos de imagen en ningún repositorio.
7. Unificar los dos sitios de producción (ver sección 5) en uno solo, con el branding nuevo aplicado.
