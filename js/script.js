/* ============================================
   SITTA UT — script.js
   Shared JavaScript Logic
============================================ */

/* === TOAST NOTIFICATION === */
function showToast(message, type = 'default', duration = 3000) {
  const existing = document.querySelector('.toast');
  if (existing) existing.remove();

  const icons = { error: '✕', success: '✓', warning: '⚠', default: 'ℹ' };
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.innerHTML = `<span>${icons[type] || icons.default}</span> ${message}`;
  document.body.appendChild(toast);

  setTimeout(() => {
    toast.style.animation = 'toastOut 0.3s ease forwards';
    setTimeout(() => toast.remove(), 300);
  }, duration);
}

/* === MODAL === */
function openModal(id) {
  const modal = document.getElementById(id);
  if (modal) {
    modal.classList.add('show');
    document.body.style.overflow = 'hidden';
  }
}

function closeModal(id) {
  const modal = document.getElementById(id);
  if (modal) {
    modal.classList.remove('show');
    document.body.style.overflow = '';
  }
}

// Close modal on overlay click
document.addEventListener('click', function (e) {
  if (e.target.classList.contains('modal-overlay')) {
    e.target.classList.remove('show');
    document.body.style.overflow = '';
  }
});

// Close on ESC
document.addEventListener('keydown', function (e) {
  if (e.key === 'Escape') {
    document.querySelectorAll('.modal-overlay.show').forEach(m => {
      m.classList.remove('show');
      document.body.style.overflow = '';
    });
  }
});

/* === SESSION HELPER === */
// Pakai localStorage agar bisa diakses via file:// protokol
function saveSession(user) {
  localStorage.setItem('sitta_user', JSON.stringify(user));
}

function getSession() {
  const s = localStorage.getItem('sitta_user');
  return s ? JSON.parse(s) : null;
}

function requireLogin() {
  const user = getSession();
  if (!user) {
    window.location.href = 'index.html';
    return null;
  }
  return user;
}

function logout() {
  localStorage.removeItem('sitta_user');
  window.location.href = 'index.html';
}

/* === GREETING === */
function getGreeting() {
  const hour = new Date().getHours();
  if (hour >= 0 && hour < 11)  return { text: 'Selamat Pagi',  icon: '🌤️' };
  if (hour >= 11 && hour < 15) return { text: 'Selamat Siang', icon: '☀️' };
  return { text: 'Selamat Sore', icon: '🌅' };
}

/* === NAVBAR ACTIVE LINK === */
function setNavActive() {
  const path = window.location.pathname.split('/').pop();
  document.querySelectorAll('.nav-link').forEach(link => {
    const href = link.getAttribute('data-href') || '';
    if (href && path.includes(href)) link.classList.add('active');
  });
}

/* === DROPDOWN NAVBAR === */
function initDropdowns() {
  document.querySelectorAll('.dropdown-toggle').forEach(btn => {
    btn.addEventListener('click', function (e) {
      e.stopPropagation();
      const menu = this.nextElementSibling;
      const isOpen = menu.classList.contains('show');
      // close all
      document.querySelectorAll('.dropdown-menu.show').forEach(m => m.classList.remove('show'));
      if (!isOpen) menu.classList.add('show');
    });
  });

  document.addEventListener('click', () => {
    document.querySelectorAll('.dropdown-menu.show').forEach(m => m.classList.remove('show'));
  });
}

/* === POPULATE NAVBAR USER === */
function populateNavUser() {
  const user = getSession();
  if (!user) return;

  const nameEl = document.getElementById('nav-user-name');
  const avatarEl = document.getElementById('nav-user-avatar');
  const roleEl = document.getElementById('nav-user-role');

  if (nameEl) nameEl.textContent = user.nama;
  if (avatarEl) avatarEl.textContent = user.nama.charAt(0).toUpperCase();
  if (roleEl) roleEl.textContent = user.role;
}

/* === FORMAT DATE === */
function formatDate(dateStr) {
  const d = new Date(dateStr);
  return d.toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' });
}

/* === INIT ON LOAD === */
document.addEventListener('DOMContentLoaded', function () {
  initDropdowns();
  setNavActive();
  populateNavUser();
});
