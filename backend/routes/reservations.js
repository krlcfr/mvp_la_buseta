const { Router } = require('express');
const db = require('../db');
const { verificarToken } = require('../middleware/auth');

const router = Router();
const CAPACIDAD_TOTAL = 48;
const HORARIO_INICIO = '12:00';
const HORARIO_FIN = '22:00';

function generarNumeroReserva() {
  return 'LB-' + Date.now().toString(36).toUpperCase() + Math.random().toString(36).substring(2, 5).toUpperCase();
}

function dentroHorario(hora) {
  return hora >= HORARIO_INICIO && hora <= HORARIO_FIN;
}

function personasEnFranja(fecha, hora) {
  const [hh, mm] = hora.split(':');
  const horaInicio = hh + ':' + mm;
  const horaFinNum = parseInt(hh) + 1;
  const horaFin = String(horaFinNum).padStart(2, '0') + ':' + mm;
  const reservas = db.prepare(`
    SELECT SUM(personas) as total FROM reservas
    WHERE fecha = ? AND hora >= ? AND hora < ? AND estado != 'cancelada'
  `).get(fecha, horaInicio, horaFin);
  return reservas.total || 0;
}

router.post('/', verificarToken, (req, res) => {
  const { fecha, hora, personas } = req.body;
  if (!fecha || !hora || !personas) {
    return res.status(400).json({ error: 'Fecha, hora y número de personas son obligatorios' });
  }
  const hoy = new Date().toISOString().split('T')[0];
  if (fecha < hoy) {
    return res.status(400).json({ error: 'No se puede reservar en fechas pasadas' });
  }
  if (!dentroHorario(hora)) {
    return res.status(400).json({ error: `El restaurante atiende de ${HORARIO_INICIO} a ${HORARIO_FIN}` });
  }
  if (personas < 1 || personas > 12) {
    return res.status(400).json({ error: 'El número de personas debe ser entre 1 y 12' });
  }
  const ocupadas = personasEnFranja(fecha, hora);
  if (ocupadas + personas > CAPACIDAD_TOTAL) {
    return res.status(409).json({ error: 'No hay capacidad disponible en esa franja horaria' });
  }
  const numero = generarNumeroReserva();
  db.prepare('INSERT INTO reservas (usuario_id, fecha, hora, personas, numero_reserva) VALUES (?, ?, ?, ?, ?)').run(
    req.usuario.id, fecha, hora, personas, numero
  );
  res.status(201).json({ mensaje: 'Reserva creada exitosamente', numero_reserva: numero });
});

router.get('/mis-reservas', verificarToken, (req, res) => {
  const reservas = db.prepare(`
    SELECT * FROM reservas WHERE usuario_id = ? ORDER BY fecha DESC, hora DESC
  `).all(req.usuario.id);
  res.json(reservas.map(r => ({
    ...r,
    puede_cancelar: r.estado !== 'cancelada',
  })));
});

router.put('/:id', verificarToken, (req, res) => {
  const { fecha, hora, personas } = req.body;
  const reserva = db.prepare('SELECT * FROM reservas WHERE id = ? AND usuario_id = ?').get(req.params.id, req.usuario.id);
  if (!reserva) {
    return res.status(404).json({ error: 'Reserva no encontrada' });
  }
  if (reserva.estado === 'cancelada') {
    return res.status(400).json({ error: 'No se puede modificar una reserva cancelada' });
  }
  const nuevaFecha = fecha || reserva.fecha;
  const nuevaHora = hora || reserva.hora;
  const nuevasPersonas = personas || reserva.personas;
  const ocupadas = personasEnFranja(nuevaFecha, nuevaHora);
  const excluyendoEsta = ocupadas - reserva.personas;
  if (excluyendoEsta + nuevasPersonas > CAPACIDAD_TOTAL) {
    return res.status(409).json({ error: 'No hay capacidad disponible en esa franja' });
  }
  db.prepare('UPDATE reservas SET fecha = ?, hora = ?, personas = ? WHERE id = ?').run(nuevaFecha, nuevaHora, nuevasPersonas, req.params.id);
  res.json({ mensaje: 'Reserva actualizada' });
});

router.delete('/:id', verificarToken, (req, res) => {
  const reserva = db.prepare('SELECT * FROM reservas WHERE id = ? AND usuario_id = ?').get(req.params.id, req.usuario.id);
  if (!reserva) {
    return res.status(404).json({ error: 'Reserva no encontrada' });
  }
  if (reserva.estado === 'cancelada') {
    return res.status(400).json({ error: 'La reserva ya está cancelada' });
  }
  const [rh, rm] = reserva.hora.split(':');
  const ahora = new Date();
  const reservaDate = new Date(reserva.fecha + 'T' + reserva.hora);
  const diffHoras = (reservaDate - ahora) / (1000 * 60 * 60);
  if (diffHoras < 2) {
    return res.status(400).json({ error: 'Solo puedes cancelar hasta 2 horas antes de la reserva' });
  }
  db.prepare('UPDATE reservas SET estado = ? WHERE id = ?').run('cancelada', req.params.id);
  res.json({ mensaje: 'Reserva cancelada' });
});

module.exports = router;
