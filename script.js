const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.primary-nav');
menuButton?.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(open));
});
nav?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menuButton?.setAttribute('aria-expanded', 'false');
}));

document.getElementById('year').textContent = new Date().getFullYear();

document.querySelectorAll('[data-service]').forEach(link => {
  link.addEventListener('click', () => {
    const service = link.getAttribute('data-service');
    const select = document.getElementById('service');
    if (select) select.value = service;
  });
});

document.getElementById('contact-form')?.addEventListener('submit', (event) => {
  event.preventDefault();
  const form = new FormData(event.currentTarget);
  const name = form.get('name');
  const email = form.get('email');
  const service = form.get('service');
  const budget = form.get('budget') || 'Not specified';
  const message = form.get('message');
  const text = [
    'Hello Elanes Digital Studio, I would like to make a project enquiry.',
    '',
    `Name: ${name}`,
    `Email: ${email}`,
    `Service: ${service}`,
    `Estimated budget: ${budget}`,
    '',
    'Project details:',
    message
  ].join('\\n');
  window.open(`https://wa.me/2347080318149?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer');
});
