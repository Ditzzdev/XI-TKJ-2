/* =========================================================
   XI TKJ 2 — Website Profil Kelas
   script.js — v1.0
   Struktur modular: setiap fitur dibungkus dalam fungsi init-nya
   sendiri agar mudah dikembangkan di versi berikutnya.
   ========================================================= */

document.addEventListener('DOMContentLoaded', () => {
  initSettingsMenu();
  initScrollReveal();
  initActiveLinkOnScroll();
  initFooterYear();
  initNetworkBackground();
});

/* ---------------------------------------------------------
   1. SETTINGS / NAVIGATION MENU (dropdown & hamburger)
   --------------------------------------------------------- */
function initSettingsMenu() {
  const toggleBtn = document.getElementById('menuToggle');
  const menu = document.getElementById('settingsMenu');
  if (!toggleBtn || !menu) return;

  const closeMenu = () => {
    menu.classList.remove('is-open');
    toggleBtn.setAttribute('aria-expanded', 'false');
  };

  const openMenu = () => {
    menu.classList.add('is-open');
    toggleBtn.setAttribute('aria-expanded', 'true');
  };

  toggleBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    const isOpen = menu.classList.contains('is-open');
    isOpen ? closeMenu() : openMenu();
  });

  // Tutup menu saat salah satu link diklik (mobile-friendly)
  menu.querySelectorAll('[data-link]').forEach((link) => {
    link.addEventListener('click', closeMenu);
  });

  // Tutup menu saat klik di luar area menu
  document.addEventListener('click', (e) => {
    if (!menu.contains(e.target) && !toggleBtn.contains(e.target)) {
      closeMenu();
    }
  });

  // Tutup menu saat menekan tombol Escape
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeMenu();
  });
}

/* ---------------------------------------------------------
   2. SCROLL REVEAL ANIMATION (fade + slide-up saat masuk viewport)
   --------------------------------------------------------- */
function initScrollReveal() {
  const revealEls = document.querySelectorAll('.reveal');
  if (!revealEls.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15, rootMargin: '0px 0px -60px 0px' }
  );

  revealEls.forEach((el) => observer.observe(el));
}

/* ---------------------------------------------------------
   3. ACTIVE LINK HIGHLIGHT SAAT SCROLL
   --------------------------------------------------------- */
function initActiveLinkOnScroll() {
  const sections = document.querySelectorAll('main section[id], .hero[id]');
  const links = document.querySelectorAll('.settings-menu__link');
  if (!sections.length || !links.length) return;

  const setActive = (id) => {
    links.forEach((link) => {
      link.classList.toggle('is-active', link.getAttribute('href') === `#${id}`);
    });
  };

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) setActive(entry.target.id);
      });
    },
    { threshold: 0.4 }
  );

  sections.forEach((section) => observer.observe(section));
}

/* ---------------------------------------------------------
   4. FOOTER — TAHUN OTOMATIS
   --------------------------------------------------------- */
function initFooterYear() {
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();
}

/* ---------------------------------------------------------
   5. BACKGROUND — ANIMASI TITIK JARINGAN (signature visual TKJ)
   Node-node halus yang saling terhubung, merepresentasikan
   tema Teknik Komputer & Jaringan. Ringan & non-intrusive.
   --------------------------------------------------------- */
function initNetworkBackground() {
  const canvas = document.getElementById('network-canvas');
  if (!canvas) return;

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReducedMotion) return;

  const ctx = canvas.getContext('2d');
  let width, height, nodes;

  const NODE_COUNT = 42;
  const MAX_DISTANCE = 140;
  const COLORS = ['#4C6FFF', '#7C5CFC', '#2FD5A6'];

  function resize() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  }

  function createNodes() {
    nodes = Array.from({ length: NODE_COUNT }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.25,
      vy: (Math.random() - 0.5) * 0.25,
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
    }));
  }

  function step() {
    ctx.clearRect(0, 0, width, height);

    // Update posisi
    nodes.forEach((n) => {
      n.x += n.vx;
      n.y += n.vy;
      if (n.x < 0 || n.x > width) n.vx *= -1;
      if (n.y < 0 || n.y > height) n.vy *= -1;
    });

    // Gambar garis penghubung antar node yang berdekatan
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        const dx = nodes[i].x - nodes[j].x;
        const dy = nodes[i].y - nodes[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < MAX_DISTANCE) {
          ctx.strokeStyle = `rgba(124, 92, 252, ${1 - dist / MAX_DISTANCE})`;
          ctx.lineWidth = 0.6;
          ctx.beginPath();
          ctx.moveTo(nodes[i].x, nodes[i].y);
          ctx.lineTo(nodes[j].x, nodes[j].y);
          ctx.stroke();
        }
      }
    }

    // Gambar node
    nodes.forEach((n) => {
      ctx.fillStyle = n.color;
      ctx.globalAlpha = 0.35;
      ctx.beginPath();
      ctx.arc(n.x, n.y, 2.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.globalAlpha = 1;
    });

    requestAnimationFrame(step);
  }

  resize();
  createNodes();
  step();

  window.addEventListener('resize', () => {
    resize();
    createNodes();
  });
}
