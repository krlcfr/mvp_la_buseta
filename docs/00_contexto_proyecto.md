# Contexto del Proyecto — La Buseta (Restaurante)

## 1. Descripción del proyecto

**La Buseta** es una plataforma web para un restaurante de mediana escala que permite a los
clientes consultar el menú, reservar mesas y realizar pedidos en línea (para consumo en mesa o
domicilio). El objetivo de negocio es reducir las reservas perdidas por teléfono ocupado y
digitalizar la toma de pedidos.

**Contexto de negocio mínimo (para que el feedback del stakeholder tenga sustancia):**
- El restaurante tiene 12 mesas, capacidad total 48 personas.
- Horario de atención: martes a domingo, La Buseta12:00 m. – 10:00 p.m.
- Menú con 4 categorías: entradas, fuertes, bebidas, postres (~35 ítems).
- Métodos de pago actuales: efectivo y datáfono en sitio (pago en línea NO está en este sprint).
- Problema actual: las reservas se gestionan por WhatsApp y llamadas, se pierden o duplican
  mesas en horas pico (viernes y sábado noche).

## 2. Equipo

| Rol | Persona | Responsabilidad |
|---|---|---|
| Product Owner | Méndez | Define el qué, prioriza el backlog, acepta/rechaza incremento |
| Scrum Master | Juan | Facilita ceremonias, elimina bloqueos, protege al equipo del scope creep |
| Stakeholder / Cliente | Cesar | Dueño del restaurante, da feedback de negocio en el Review |
| Dev (Tech Lead) | Santiago | Guía decisiones técnicas, también codifica |
| Dev (Backend) | Cristian | API, lógica de negocio, base de datos |
| Dev (Backend) | Vanessa | API, lógica de negocio, base de datos |
| Dev (Frontend) | Andres | Interfaz cliente |
| Dev (Frontend) | Narilin | Interfaz cliente |

**Equipo de desarrollo real: 5 personas** (Santiago, Cristian, Vanessa, Andres, Narilin).
Méndez, Juan y Cesar no producen incremento, eso es clave para la cuenta de capacidad — no se
infla el equipo de 8 como si los 8 escribieran código.

## 3. Parámetros del Sprint

- **Duración del sprint:** 1 semana (5 días hábiles: lunes a viernes).
- **Capacidad estimada del equipo:** primer sprint, sin velocidad histórica. Se usa una
  heurística conservadora de ~4 puntos por desarrollador por semana → **capacidad ≈ 20 puntos.**
- **Compromiso real tomado:** 7 HU = 26 puntos → **overcommitment del 30%** (decisión consciente
  del equipo, documentada como riesgo en la Planning, no como descuido).

## 4. Definition of Ready (DoR) — para que una HU entre al Sprint Backlog

Una Historia de Usuario está "lista" si cumple TODO esto:
1. Tiene formato `Como / Quiero / Para` claro.
2. Tiene Criterios de Aceptación verificables (no ambiguos).
3. Está estimada en t-shirt size por el equipo (no por una sola persona).
4. Si tiene componente visual, tiene wireframe o referencia mínima adjunta.
5. Sus dependencias técnicas están identificadas (ej. "depende de HU01 para tener usuario").
6. El PO está disponible para responder dudas durante el sprint.

## 5. Definition of Done (DoD) — para que una HU se considere terminada

Una Historia de Usuario está "Done" si cumple TODO esto:
1. Código desarrollado y subido a la rama `develop`.
2. Revisado por al menos un par (code review, no autoaprobación).
3. Pruebas unitarias mínimas pasando para la lógica crítica.
4. Desplegado en ambiente de staging y accesible para demo.
5. Validado contra cada Criterio de Aceptación, uno por uno.
6. Sin bugs críticos o bloqueantes abiertos asociados a esa HU.
7. Documentación mínima de la funcionalidad (qué hace, cómo se prueba).

> Si una HU no cumple los 7 puntos, **no se demuestra como terminada en el Review** — se muestra
> como "en progreso" o no se muestra. Esto es la regla que evita maquillar el incremento.
