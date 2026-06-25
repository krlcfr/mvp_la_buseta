const { Router } = require('express');
const db = require('../db');

const router = Router();

router.get('/', (req, res) => {
  const categorias = db.prepare('SELECT * FROM categorias ORDER BY orden').all();
  const items = db.prepare(`
    SELECT mi.*, c.nombre as categoria
    FROM menu_items mi
    JOIN categorias c ON c.id = mi.categoria_id
    ORDER BY c.orden, mi.nombre
  `).all();
  const menu = categorias.map(cat => ({
    id: cat.id,
    nombre: cat.nombre,
    items: items.filter(i => i.categoria_id === cat.id).map(i => ({
      id: i.id,
      nombre: i.nombre,
      descripcion: i.descripcion,
      precio: i.precio,
      disponible: i.disponible === 1,
    })),
  }));
  res.json(menu);
});

router.get('/items', (req, res) => {
  const items = db.prepare(`
    SELECT mi.*, c.nombre as categoria
    FROM menu_items mi
    JOIN categorias c ON c.id = mi.categoria_id
    ORDER BY c.orden, mi.nombre
  `).all();
  res.json(items.map(i => ({ ...i, disponible: i.disponible === 1 })));
});

module.exports = router;
