const API = '/api';

function getToken() { return localStorage.getItem('token'); }
function getUser() { return JSON.parse(localStorage.getItem('usuario') || 'null'); }
function setAuth(token, usuario) {
  localStorage.setItem('token', token);
  localStorage.setItem('usuario', JSON.stringify(usuario));
}
function clearAuth() {
  localStorage.removeItem('token');
  localStorage.removeItem('usuario');
}
function isAdmin() { const u = getUser(); return u && u.rol === 'admin'; }
function isLoggedIn() { return !!getToken(); }

async function apiFetch(path, options = {}) {
  const headers = { 'Content-Type': 'application/json', ...options.headers };
  const token = getToken();
  if (token) headers['Authorization'] = `Bearer ${token}`;
  const res = await fetch(`${API}${path}`, { ...options, headers });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || 'Error de conexión');
  return data;
}

function redirectIfNotLogged() {
  if (!isLoggedIn()) window.location.href = '/login.html';
}
function redirectIfNotAdmin() {
  redirectIfNotLogged();
  if (!isAdmin()) window.location.href = '/';
}

function showAlert(msg, type = 'error', containerId = 'alerts') {
  const container = document.getElementById(containerId);
  if (!container) return;
  const div = document.createElement('div');
  div.className = `alert alert-${type}`;
  div.textContent = msg;
  container.appendChild(div);
  setTimeout(() => div.remove(), 4000);
}

function renderNav() {
  const nav = document.getElementById('nav-links');
  if (!nav) return;
  const user = getUser();
  if (user) {
    nav.innerHTML = `
      <span class="user-name">${user.nombre}</span>
      <a href="/menu.html">Menú</a>
      <a href="/reserve.html">Reservar</a>
      <a href="/order.html">Pedir</a>
      <a href="/my-reservations.html">Mis Reservas</a>
      ${user.rol === 'admin' ? '<a href="/admin.html">Admin</a>' : ''}
      <button onclick="logout()">Cerrar Sesión</button>
    `;
  } else {
    nav.innerHTML = `
      <a href="/menu.html">Menú</a>
      <a href="/login.html">Iniciar Sesión</a>
      <a href="/register.html">Registrarse</a>
    `;
  }
}

function logout() {
  clearAuth();
  window.location.href = '/';
}

document.addEventListener('DOMContentLoaded', renderNav);
