# Estimación, MVP y Sprint Goal

## 1. Tabla de estimación t-shirt → puntos

| T-shirt | Puntos | Significado práctico |
|---|---|---|
| XS | 1 | Cambio trivial, < 2 horas |
| S | 2 | Tarea simple, bien entendida, < 1 día |
| M | 3 | Tarea con algo de lógica, 1-2 días |
| L | 5 | Tarea compleja, varios componentes, 2-3 días |
| XL | 8 | Tarea grande, alto riesgo o incertidumbre, 3-4 días, candidata a partirse |

## 2. Capacidad del equipo (Sprint de 1 semana)

- Desarrolladores reales: **5** (Santiago, Cristian, Vanessa, Andres, Narilin).
- Heurística usada (primer sprint, sin velocidad histórica): **4 puntos/dev/semana.**
- **Capacidad estimada del sprint: 5 × 4 = 20 puntos.**
- Méndez, Juan y Cesar no se cuentan en la capacidad de desarrollo (no producen incremento).

## 3. Compromiso tomado vs. capacidad

| Concepto | Valor |
|---|---|
| Capacidad estimada | 20 pts |
| Total backlog priorizado para este sprint | 26 pts |
| Overcommitment | +6 pts (≈30%) |

**Decisión del equipo:** se acepta el sobre-compromiso de forma consciente porque Cesar necesita
ver el flujo completo (reserva + pedido) para validar el concepto de negocio, no fragmentos
sueltos. El riesgo se documenta en la Planning y se define de antemano cuál HU se sacrifica
primero si el sprint se atrasa (ver sección 5).

## 4. Definición de MVP

El MVP de este sprint es el **flujo mínimo de valor de punta a punta**: un cliente se registra,
ve el menú, reserva mesa y hace un pedido; el restaurante puede ver esa reserva.

**HU que componen el MVP (innegociables):**
- HU01 — Registro/Login
- HU02 — Ver menú
- HU03 — Reservar mesa
- HU04 — Realizar pedido

**HU que mejoran la experiencia pero NO son MVP (se sacrifican primero si hay atraso):**
- HU06 — Panel admin de reservas
- HU07 — Cancelar/modificar reserva
- HU05 — Notificación de confirmación

> Importante: HU06 (panel admin) está marcada "Should" en MoSCoW pero el equipo decide
> protegerla casi al nivel de MVP porque sin ella Cesar no tiene cómo *ver* el resultado de HU03
> desde el lado del negocio. Esto se discute explícitamente en la Planning (ver guion).

## 5. Orden de sacrificio si el sprint se atrasa

1. **Primero se corta:** HU05 (notificación) — es la de menor impacto si no sale a tiempo.
2. **Segundo:** HU07 (cancelar/modificar) — incómodo pero no rompe la demo.
3. **Última línea roja, no se toca sin hablar con Cesar:** HU06 (panel admin) — porque sin ella
   el negocio no tiene forma de ver el valor entregado.
4. **HU01–HU04 son intocables** — sin ellas no hay Sprint Goal cumplido.

## 6. Sprint Goal

> **"Al finalizar este sprint, un cliente podrá registrarse, consultar el menú, reservar una
> mesa y realizar un pedido básico de principio a fin; y el restaurante podrá ver esa reserva
> desde un panel simple para organizar su operación diaria."**

Este objetivo es la vara con la que se mide el Review: no se mide "¿cuántos puntos
completamos?", se mide "¿se cumplió esta frase o no?".
