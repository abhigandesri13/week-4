// script.js - mobile menu + contact form validation
document.addEventListener('DOMContentLoaded', () => {

  // Mobile menu toggle: find menu-toggle buttons and toggle the .nav-links inside same nav-wrap
  document.querySelectorAll('.menu-toggle').forEach(btn => {
    btn.addEventListener('click', () => {
      const navWrap = btn.closest('.nav-wrap');
      if (!navWrap) return;
      const links = navWrap.querySelector('.nav-links');
      if (!links) return;
      links.classList.toggle('show');
      // optional: set aria-expanded on button
      const expanded = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', String(!expanded));
    });
  });

  // Close mobile menu when clicking outside (optional, small UX improvement)
  document.addEventListener('click', (e) => {
    const openNav = document.querySelector('.nav-links.show');
    if (!openNav) return;
    // if click is inside nav-wrap or on menu-toggle, do nothing
    const navWrap = openNav.closest('.nav-wrap');
    if (navWrap && navWrap.contains(e.target)) return;
    openNav.classList.remove('show');
    const btn = document.querySelector('.menu-toggle[aria-expanded="true"]');
    if (btn) btn.setAttribute('aria-expanded', 'false');
  });

  // Contact form validation (front-end demo only)
  const form = document.getElementById('contactForm');
  const status = document.getElementById('formStatus');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = form.elements['name'].value.trim();
      const email = form.elements['email'].value.trim();
      const message = form.elements['message'].value.trim();

      if (!name || !email || !message) {
        showStatus('Please fill in all fields.', true);
        return;
      }
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/i;
      if (!emailPattern.test(email)) {
        showStatus('Please enter a valid email address.', true);
        return;
      }

      // Demo: pretend to send, then reset
      showStatus('Thank you — your message has been received (demo).', false);
      form.reset();
    });
  }

  function showStatus(msg, isError) {
    if (!status) {
      alert(msg);
      return;
    }
    status.textContent = msg;
    status.style.color = isError ? 'crimson' : 'green';
  }
});
