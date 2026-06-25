const { Router } = require('express');
const bcrypt = require('bcryptjs');
const db = require('../db');
const { generarToken, verificarToken } = require('../middleware/auth');

const router = Router();

router.post('/registro', (req, res) => {
  const { nombre, email, password } = req.body;
  if (!nombre || !email || !password) {
    return res.status(400).json({ error: 'Todos los campos son obligatorios' });
  }
  if (password.length < 8) {
    return res.status(400).json({ error: 'La contraseña debe tener al menos 8 caracteres' });
  }
  const existe = db.prepare('SELECT id FROM usuarios WHERE email = ?').get(email);
  if (existe) {
    return res.status(409).json({ error: 'El correo ya está registrado' });
  }
  const hash = bcrypt.hashSync(password, 10);
  const result = db.prepare('INSERT INTO usuarios (nombre, email, password) VALUES (?, ?, ?)').run(nombre, email, hash);
  const usuario = { id: result.lastInsertRowid, nombre, email, rol: 'cliente' };
  const token = generarToken(usuario);
  res.status(201).json({ token, usuario });
});

router.post('/login', (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ error: 'Correo y contraseña son obligatorios' });
  }
  const usuario = db.prepare('SELECT * FROM usuarios WHERE email = ?').get(email);
  if (!usuario || !bcrypt.compareSync(password, usuario.password)) {
    return res.status(401).json({ error: 'Credenciales inválidas' });
  }
  const token = generarToken(usuario);
  res.json({ token, usuario: { id: usuario.id, nombre: usuario.nombre, email: usuario.email, rol: usuario.rol } });
});

router.get('/perfil', verificarToken, (req, res) => {
  res.json(req.usuario);
});

module.exports = router;
