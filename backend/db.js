const initSqlJs = require('sql.js');
const fs = require('fs');
const path = require('path');
const bcrypt = require('bcryptjs');

const DB_PATH = path.join(__dirname, 'labuseta.db');
let db = null;

class StmtWrapper {
  constructor(sql) {
    this.sql = sql;
  }
  get(...params) {
    const stmt = db.prepare(this.sql);
    if (params.length > 0) stmt.bind(params);
    const result = stmt.step() ? stmt.getAsObject() : undefined;
    stmt.free();
    return result;
  }
  all(...params) {
    const stmt = db.prepare(this.sql);
    if (params.length > 0) stmt.bind(params);
    const rows = [];
    while (stmt.step()) rows.push(stmt.getAsObject());
    stmt.free();
    return rows;
  }
  run(...params) {
    const stmt = db.prepare(this.sql);
    if (params.length > 0) stmt.bind(params);
    stmt.step();
    const lastId = db.exec("SELECT last_insert_rowid() as id")[0].values[0][0];
    const changes = db.getRowsModified();
    stmt.free();
    saveDB();
    return { lastInsertRowid: lastId, changes };
  }
}

function saveDB() {
  const data = db.export();
  fs.writeFileSync(DB_PATH, Buffer.from(data));
}

function seedData() {
  const catCount = exports.prepare('SELECT COUNT(*) as count FROM categorias').get();
  if (catCount.count > 0) return;

  const insertCat = exports.prepare('INSERT INTO categorias (nombre, orden) VALUES (?, ?)');
  insertCat.run('Entradas', 1);
  insertCat.run('Fuertes', 2);
  insertCat.run('Bebidas', 3);
  insertCat.run('Postres', 4);

  const insertItem = exports.prepare('INSERT INTO menu_items (categoria_id, nombre, descripcion, precio, disponible) VALUES (?, ?, ?, ?, ?)');
  const items = [
    [1, 'Tequeños (6 und)', 'Palitos de queso frito', 12.0, 1],
    [1, 'Ceviche de Camarón', 'Camarón marinado en limón con cebolla morada', 18.0, 1],
    [1, 'Nachos con Queso', 'Totopos bañados en queso cheddar con jalapeño', 10.0, 1],
    [1, 'Empanadas (3 und)', 'De carne, pollo o queso', 9.0, 1],
    [2, 'Parrilla La Buseta', 'Carne, pollo, chorizo, morcilla con papas y ensalada', 35.0, 1],
    [2, 'Pasta Alfredo con Pollo', 'Pasta cremosa con pollo grillé y champiñones', 22.0, 1],
    [2, 'Hamburguesa Clásica', '200g de carne angus, queso, lechuga y tomate', 18.0, 1],
    [2, 'Cazón Rebozado', 'Tiburón empanizado con arroz y ensalada', 24.0, 1],
    [2, 'Arepa Reina Pepiada', 'Arepa rellena de pollo con aguacate y mayonesa', 14.0, 1],
    [3, 'Coca-Cola', 'Lata 355ml', 3.0, 1],
    [3, 'Agua Mineral', 'Botella 500ml', 2.5, 1],
    [3, 'Jugo Natural', 'Parchita, naranja o limón', 5.0, 1],
    [3, 'Cerveza Polar', 'Botella 330ml', 5.0, 1],
    [3, 'Club Sandwich', 'Tostado triple con pollo, lechuga y tomate', 16.0, 0],
    [4, 'Torta de Chocolate', 'Porción individual con helado de vainilla', 8.0, 1],
    [4, 'Flan de Queso', 'Con salsa de caramelo', 7.0, 1],
    [4, 'Helado (2 bolas)', 'Vainilla, chocolate o fresa', 6.0, 1],
  ];
  for (const item of items) insertItem.run(...item);

  const admin = exports.prepare('SELECT id FROM usuarios WHERE email = ?').get('cesar@labuseta.com');
  if (!admin) {
    const hash = bcrypt.hashSync('admin123', 10);
    exports.prepare('INSERT INTO usuarios (nombre, email, password, rol) VALUES (?, ?, ?, ?)').run('Cesar', 'cesar@labuseta.com', hash, 'admin');
  }
}

exports.prepare = (sql) => new StmtWrapper(sql);
exports.exec = (sql) => db.exec(sql);
exports.run = (sql, params) => { db.run(sql, params); saveDB(); };

exports.initDB = async function () {
  const SQL = await initSqlJs();
  if (fs.existsSync(DB_PATH)) {
    const buffer = fs.readFileSync(DB_PATH);
    db = new SQL.Database(buffer);
  } else {
    db = new SQL.Database();
  }
  db.run('PRAGMA foreign_keys = ON');

  db.exec(`
    CREATE TABLE IF NOT EXISTS usuarios (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      nombre TEXT NOT NULL,
      email TEXT UNIQUE NOT NULL,
      password TEXT NOT NULL,
      rol TEXT DEFAULT 'cliente',
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );
    CREATE TABLE IF NOT EXISTS categorias (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      nombre TEXT NOT NULL UNIQUE,
      orden INTEGER DEFAULT 0
    );
    CREATE TABLE IF NOT EXISTS menu_items (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      categoria_id INTEGER NOT NULL,
      nombre TEXT NOT NULL,
      descripcion TEXT,
      precio REAL NOT NULL,
      disponible INTEGER DEFAULT 1,
      FOREIGN KEY (categoria_id) REFERENCES categorias(id)
    );
    CREATE TABLE IF NOT EXISTS reservas (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      usuario_id INTEGER NOT NULL,
      fecha TEXT NOT NULL,
      hora TEXT NOT NULL,
      personas INTEGER NOT NULL,
      estado TEXT DEFAULT 'pendiente',
      numero_reserva TEXT UNIQUE,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (usuario_id) REFERENCES usuarios(id)
    );
    CREATE TABLE IF NOT EXISTS pedidos (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      usuario_id INTEGER NOT NULL,
      reserva_id INTEGER,
      tipo TEXT NOT NULL CHECK(tipo IN ('mesa', 'domicilio')),
      direccion TEXT,
      estado TEXT DEFAULT 'Recibido',
      numero_pedido TEXT UNIQUE,
      subtotal REAL DEFAULT 0,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (usuario_id) REFERENCES usuarios(id),
      FOREIGN KEY (reserva_id) REFERENCES reservas(id)
    );
    CREATE TABLE IF NOT EXISTS pedido_items (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      pedido_id INTEGER NOT NULL,
      menu_item_id INTEGER NOT NULL,
      cantidad INTEGER NOT NULL DEFAULT 1,
      precio_unitario REAL NOT NULL,
      FOREIGN KEY (pedido_id) REFERENCES pedidos(id),
      FOREIGN KEY (menu_item_id) REFERENCES menu_items(id)
    );
  `);
  saveDB();
  seedData();
  saveDB();
};
