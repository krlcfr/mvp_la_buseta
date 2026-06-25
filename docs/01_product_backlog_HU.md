# Product Backlog

Escala t-shirt usada: **XS=1 · S=2 · M=3 · L=5 · XL=8** (puntos de historia, escala tipo Fibonacci
abreviada — facilita comparar tamaños sin fingir precisión que no existe en un primer sprint).

---

## HU01 — Registro e inicio de sesión de cliente

**Como** cliente del restaurante,
**quiero** crear una cuenta e iniciar sesión,
**para** poder reservar mesa y hacer pedidos identificado, sin repetir mis datos cada vez.

**Criterios de Aceptación:**
- Dado que ingreso correo, nombre y contraseña válidos, puedo crear una cuenta.
- Dado que ya tengo cuenta, puedo iniciar sesión con correo y contraseña.
- Si la contraseña tiene menos de 8 caracteres, el sistema rechaza el registro y explica por qué.
- Si el correo ya existe, el sistema lo indica sin revelar si la contraseña es correcta o no.

**Prioridad MoSCoW:** Must · **T-shirt:** M (3 pts) · **Equipo:** Backend (Cristian) + Frontend (Andres)
**Dependencias:** Ninguna (es la base de las demás).

---

## HU02 — Ver menú digital

**Como** cliente,
**quiero** ver el menú del restaurante organizado por categorías con precios,
**para** decidir qué pedir antes de reservar o pedir.

**Criterios de Aceptación:**
- El menú se muestra agrupado en entradas, fuertes, bebidas, postres.
- Cada ítem muestra nombre, precio y una descripción corta.
- Si un ítem no está disponible ese día, se muestra deshabilitado, no oculto.

**Prioridad MoSCoW:** Must · **T-shirt:** S (2 pts) · **Equipo:** Frontend (Narilin)
**Dependencias:** Ninguna.

---

## HU03 — Reservar mesa

**Como** cliente,
**quiero** reservar una mesa eligiendo fecha, hora y número de personas,
**para** asegurar mi espacio sin tener que llamar por teléfono.

**Criterios de Aceptación:**
- Puedo elegir fecha, hora (dentro del horario de atención) y número de personas (1 a 12).
- El sistema no permite reservar una mesa si la capacidad total de esa franja ya está cubierta.
- Al confirmar, recibo un número de reserva en pantalla.
- No se permite reservar en fechas pasadas ni fuera del horario del restaurante.

**Prioridad MoSCoW:** Must · **T-shirt:** L (5 pts) · **Equipo:** Backend (Vanessa) + Frontend (Andres)
**Dependencias:** HU01 (requiere usuario identificado).

---

## HU04 — Realizar pedido (mesa o domicilio)

**Como** cliente,
**quiero** armar un pedido desde el menú y enviarlo al restaurante,
**para** que mi comida esté lista cuando llegue o me llegue a domicilio.

**Criterios de Aceptación:**
- Puedo agregar ítems del menú a un carrito y ver el subtotal.
- Puedo elegir entre "consumo en mesa" (asociado a una reserva) o "domicilio" (con dirección).
- Al confirmar el pedido, el sistema genera un número de pedido y un estado inicial ("Recibido").
- El pedido confirmado es visible para el restaurante (vínculo con HU06).

**Prioridad MoSCoW:** Must · **T-shirt:** XL (8 pts) · **Equipo:** Backend (Cristian + Vanessa) + Frontend (Narilin)
**Dependencias:** HU01, HU02, y parcialmente HU03 (si es consumo en mesa).

---

## HU05 — Notificación de confirmación de reserva

**Como** cliente,
**quiero** recibir una confirmación por correo cuando reservo,
**para** tener constancia de mi reserva sin depender de recordarla de memoria.

**Criterios de Aceptación:**
- Al confirmar una reserva exitosa, se envía un correo con fecha, hora, número de personas y número de reserva.
- Si el envío de correo falla, la reserva igual queda registrada (el correo no es bloqueante).

**Prioridad MoSCoW:** Could · **T-shirt:** S (2 pts) · **Equipo:** Backend (Cristian)
**Dependencias:** HU03.

---

## HU06 — Panel de administración de reservas (vista del restaurante)

**Como** dueño del restaurante (Cesar),
**quiero** ver en un panel simple las reservas del día,
**para** organizar las mesas sin tener que revisar WhatsApp o el cuaderno físico.

**Criterios de Aceptación:**
- Veo una lista de reservas del día ordenadas por hora, con nombre, personas y mesa.
- Puedo marcar una reserva como "Confirmada", "En curso" o "No show".
- El panel se actualiza cuando entra una reserva nueva (sin necesidad de recargar manualmente, refresco aceptable cada 30s).

**Prioridad MoSCoW:** Should · **T-shirt:** M (3 pts) · **Equipo:** Backend (Vanessa) + Frontend (Narilin)
**Dependencias:** HU03.

---

## HU07 — Cancelar o modificar una reserva

**Como** cliente,
**quiero** cancelar o cambiar la hora de mi reserva,
**para** no perder mi cupo si algo cambia, ni bloquear una mesa que ya no voy a usar.

**Criterios de Aceptación:**
- Puedo cancelar una reserva propia hasta 2 horas antes de la hora reservada.
- Puedo modificar hora/número de personas sujeto a disponibilidad, igual que en HU03.
- Al cancelar, la mesa queda disponible de inmediato para otra reserva.

**Prioridad MoSCoW:** Should · **T-shirt:** M (3 pts) · **Equipo:** Backend (Vanessa) + Frontend (Andres)
**Dependencias:** HU03.


