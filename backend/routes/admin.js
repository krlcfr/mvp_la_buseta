const { Router } = require('express');
const db = require('../db');
const { verificarToken, verificarAdmin } = require('../middleware/auth');

const router = Router();

router.get('/reservas', verificarToken, verificarAdmin, (req, res) => {
  const { fecha } = req.query;
  const hoy = new Date().toISOString().split('T')[0];
  const filterDate = fecha || hoy;
  const reservas = db.prepare(`
    SELECT r.*, u.nombre as cliente_nombre, u.email as cliente_email
    FROM reservas r
    JOIN usuarios u ON u.id = r.usuario_id
    WHERE r.fecha = ?
    ORDER BY r.hora ASC
  `).all(filterDate);
  res.json(reservas);
});

router.put('/reservas/:id/estado', verificarToken, verificarAdmin, (req, res) => {
  const { estado } = req.body;
  const validos = ['pendiente', 'confirmada', 'en_curso', 'no_show', 'cancelada'];
  if (!validos.includes(estado)) {
    return res.status(400).json({ error: `Estado inválido. Valores: ${validos.join(', ')}` });
  }
  const reserva = db.prepare('SELECT * FROM reservas WHERE id = ?').get(req.params.id);
  if (!reserva) {
    return res.status(404).json({ error: 'Reserva no encontrada' });
  }
  db.prepare('UPDATE reservas SET estado = ? WHERE id = ?').run(estado, req.params.id);
  res.json({ mensaje: 'Estado actualizado' });
});

router.get('/reservas/hoy', verificarToken, verificarAdmin, (req, res) => {
  const hoy = new Date().toISOString().split('T')[0];
  const stats = db.prepare(`
    SELECT
      COUNT(*) as total,
      SUM(CASE WHEN estado = 'pendiente' THEN 1 ELSE 0 END) as pendientes,
      SUM(CASE WHEN estado = 'confirmada' THEN 1 ELSE 0 END) as confirmadas,
      SUM(personas) as personas_totales
    FROM reservas WHERE fecha = ?
  `).get(hoy);
  const capacidadDisponible = 48 - (stats.personas_totales || 0);
  res.json({ ...stats, capacidad_disponible: Math.max(0, capacidadDisponible) });
});

router.get('/pedidos', verificarToken, verificarAdmin, (req, res) => {
  const pendientes = db.prepare(`
    SELECT p.*, u.nombre as cliente_nombre
    FROM pedidos p
    JOIN usuarios u ON u.id = p.usuario_id
    WHERE p.estado = 'Recibido'
    ORDER BY p.created_at ASC
  `).all();
  res.json(pendientes);
});

router.put('/pedidos/:id/estado', verificarToken, verificarAdmin, (req, res) => {
  const { estado } = req.body;
  const validos = ['Recibido', 'Preparando', 'Listo', 'Entregado'];
  if (!validos.includes(estado)) {
    return res.status(400).json({ error: 'Estado inválido' });
  }
  db.prepare('UPDATE pedidos SET estado = ? WHERE id = ?').run(estado, req.params.id);
  res.json({ mensaje: 'Estado de pedido actualizado' });
});

module.exports = router;
