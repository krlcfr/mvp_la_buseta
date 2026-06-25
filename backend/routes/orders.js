const { Router } = require('express');
const db = require('../db');
const { verificarToken } = require('../middleware/auth');

const router = Router();

function generarNumeroPedido() {
  return 'P-' + Date.now().toString(36).toUpperCase() + Math.random().toString(36).substring(2, 4).toUpperCase();
}

router.post('/', verificarToken, (req, res) => {
  const { items, tipo, direccion, reserva_id } = req.body;
  if (!items || !Array.isArray(items) || items.length === 0) {
    return res.status(400).json({ error: 'Debe incluir al menos un ítem' });
  }
  if (!tipo || !['mesa', 'domicilio'].includes(tipo)) {
    return res.status(400).json({ error: 'Tipo debe ser "mesa" o "domicilio"' });
  }
  if (tipo === 'domicilio' && !direccion) {
    return res.status(400).json({ error: 'Dirección es obligatoria para domicilio' });
  }
  if (tipo === 'mesa' && !reserva_id) {
    return res.status(400).json({ error: 'Debe asociar el pedido a una reserva' });
  }
  if (tipo === 'mesa') {
    const reserva = db.prepare('SELECT * FROM reservas WHERE id = ? AND usuario_id = ?').get(reserva_id, req.usuario.id);
    if (!reserva) {
      return res.status(404).json({ error: 'Reserva no encontrada' });
    }
  }

  let subtotal = 0;
  const itemRecords = [];
  for (const item of items) {
    const menuItem = db.prepare('SELECT * FROM menu_items WHERE id = ? AND disponible = 1').get(item.id);
    if (!menuItem) {
      return res.status(400).json({ error: `Ítem con id ${item.id} no disponible` });
    }
    const cantidad = item.cantidad || 1;
    subtotal += menuItem.precio * cantidad;
    itemRecords.push({ menuItem, cantidad });
  }

  const numero = generarNumeroPedido();
  const result = db.prepare(`
    INSERT INTO pedidos (usuario_id, reserva_id, tipo, direccion, estado, numero_pedido, subtotal)
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `).run(req.usuario.id, reserva_id || null, tipo, direccion || null, 'Recibido', numero, subtotal);

  const insertItem = db.prepare('INSERT INTO pedido_items (pedido_id, menu_item_id, cantidad, precio_unitario) VALUES (?, ?, ?, ?)');
  for (const ir of itemRecords) {
    insertItem.run(result.lastInsertRowid, ir.menuItem.id, ir.cantidad, ir.menuItem.precio);
  }

  res.status(201).json({ mensaje: 'Pedido creado exitosamente', numero_pedido: numero, subtotal });
});

router.get('/mis-pedidos', verificarToken, (req, res) => {
  const pedidos = db.prepare(`
    SELECT p.*, GROUP_CONCAT(mi.nombre || ' x' || pi.cantidad, ', ') as items_desc
    FROM pedidos p
    LEFT JOIN pedido_items pi ON pi.pedido_id = p.id
    LEFT JOIN menu_items mi ON mi.id = pi.menu_item_id
    WHERE p.usuario_id = ?
    GROUP BY p.id
    ORDER BY p.created_at DESC
  `).all(req.usuario.id);
  res.json(pedidos);
});

module.exports = router;
