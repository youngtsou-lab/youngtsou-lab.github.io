// ---------- Detail modals (research cards, presentation photos) ----------
document.querySelectorAll('[data-modal]').forEach((trigger) => {
  const dialog = document.getElementById(trigger.dataset.modal);
  if (!dialog) return;
  const open = () => {
    dialog.showModal();
    dialog.scrollTop = 0;
    document.body.classList.add('modal-open');
  };
  trigger.addEventListener('click', open);
  // Non-button triggers (presentation entries) also open with Enter / Space
  if (trigger.tagName !== 'BUTTON') {
    trigger.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); }
    });
  }
});

document.querySelectorAll('dialog.modal').forEach((dialog) => {
  dialog.querySelector('.modal-close').addEventListener('click', () => dialog.close());
  // Close when clicking the backdrop (outside the dialog box)
  dialog.addEventListener('click', (e) => {
    const r = dialog.getBoundingClientRect();
    const inside = e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom;
    if (!inside) dialog.close();
  });
  dialog.addEventListener('close', () => document.body.classList.remove('modal-open'));
});

// ---------- "See field photos" links inside research modals ----------
document.querySelectorAll('.field-link').forEach((link) => {
  link.addEventListener('click', (e) => {
    e.preventDefault();
    link.closest('dialog')?.close();
    if (window.openFieldSite) window.openFieldSite(link.dataset.site);
  });
});

// ---------- Highlight the nav link of the section in view ----------
const navLinks = [...document.querySelectorAll('.nav-links a')];
const sections = navLinks
  .map((a) => document.querySelector(a.getAttribute('href')))
  .filter(Boolean);

function updateActive() {
  const y = window.scrollY + window.innerHeight * 0.35;
  let current = sections[0];
  for (const s of sections) if (s.offsetTop <= y) current = s;
  // At the bottom of the page, the last section is current
  if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 2) current = sections[sections.length - 1];
  navLinks.forEach((a) => a.classList.toggle('active', a.getAttribute('href') === '#' + current.id));
}
window.addEventListener('scroll', updateActive, { passive: true });
updateActive();
