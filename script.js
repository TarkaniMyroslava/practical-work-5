'use strict';

/* ==========================================================
   1. Клієнтська маршрутизація (Підхід А: hashchange)
   ========================================================== */

const DEFAULT_ROUTE = 'catalog';

const sections = document.querySelectorAll('.page');
const navLinks = document.querySelectorAll('.main-nav__link');

// Допустимі маршрути беремо з id секцій — окремої таблиці підтримувати не треба
const routes = new Set(Array.from(sections, (section) => section.id));

function getRouteFromHash() {
  const route = window.location.hash.slice(1);
  return routes.has(route) ? route : DEFAULT_ROUTE;
}

function renderRoute(route) {
  sections.forEach((section) => {
    section.classList.toggle('is-hidden', section.id !== route);
  });

  navLinks.forEach((link) => {
    const isActive = link.getAttribute('href') === `#${route}`;
    link.classList.toggle('is-active', isActive);
    if (isActive) {
      link.setAttribute('aria-current', 'page');
    } else {
      link.removeAttribute('aria-current');
    }
  });

  window.scrollTo(0, 0);
}

window.addEventListener('hashchange', () => renderRoute(getRouteFromHash()));

// Початкове відображення (в тому числі, якщо сторінку відкрито одразу з #about)
renderRoute(getRouteFromHash());


/* ==========================================================
   2. State Monitor: таймер сесії
   Живе у <header>, який ніколи не перемальовується,
   тому відлік не переривається під час навігації.
   ========================================================== */

const timerOutput = document.getElementById('session-timer');
let secondsElapsed = 0;

function formatTime(totalSeconds) {
  const h = String(Math.floor(totalSeconds / 3600)).padStart(2, '0');
  const m = String(Math.floor((totalSeconds % 3600) / 60)).padStart(2, '0');
  const s = String(totalSeconds % 60).padStart(2, '0');
  return `${h}:${m}:${s}`;
}

window.setInterval(() => {
  secondsElapsed += 1;
  timerOutput.textContent = formatTime(secondsElapsed);
}, 1000);


/* ==========================================================
   3. Форма зворотного зв'язку (без сервера — лише перевірка стану)
   ========================================================== */

const form = document.getElementById('feedback-form');
const statusEl = document.getElementById('form-status');

form.addEventListener('submit', (event) => {
  event.preventDefault();

  let hasErrors = false;
  form.querySelectorAll('.form__field').forEach((field) => {
    const control = field.querySelector('input, textarea');
    const isValid = control.checkValidity() && control.value.trim() !== '';
    field.classList.toggle('is-invalid', !isValid);
    if (!isValid) hasErrors = true;
  });

  statusEl.classList.toggle('is-error', hasErrors);
  statusEl.classList.toggle('is-ok', !hasErrors);

  if (hasErrors) {
    statusEl.textContent = 'Перевірте, будь ласка, виділені поля.';
    return;
  }

  statusEl.textContent = 'Дякуємо! Повідомлення прийнято (демонстрація, без відправки на сервер).';
  form.reset();
});
