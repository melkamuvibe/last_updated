// 1. Dynamic greeting based on the visitor's local time
const hour = new Date().getHours();
document.getElementById('greeting').textContent =
  (hour < 12 ? 'Good morning,' : hour < 18 ? 'Good afternoon,' : 'Good evening,');

// 2. Mobile menu toggle
const menuBtn = document.getElementById('menuBtn');
const navList = document.getElementById('navList');
menuBtn.addEventListener('click', () => {
  const open = navList.classList.toggle('open');
  menuBtn.setAttribute('aria-expanded', open);
});
navList.addEventListener('click', e => { if (e.target.tagName === 'A') { navList.classList.remove('open'); menuBtn.setAttribute('aria-expanded', false); } });

// 3. Dark/light theme switch (remembered with localStorage)
const root = document.documentElement, themeBtn = document.getElementById('themeBtn');
function setTheme(t) {
  root.dataset.theme = t;
  themeBtn.textContent = t === 'dark' ? 'Light' : 'Dark';
  themeBtn.setAttribute('aria-label', 'Switch to ' + (t === 'dark' ? 'light' : 'dark') + ' mode');
  try { localStorage.setItem('theme', t); } catch (e) {}
}
let saved = 'dark'; try { saved = localStorage.getItem('theme') || 'dark'; } catch (e) {}
setTheme(saved);
themeBtn.addEventListener('click', () => setTheme(root.dataset.theme === 'dark' ? 'light' : 'dark'));

// 4. Skill bars fill when scrolled into view
const obs = new IntersectionObserver(entries => entries.forEach(en => {
  if (en.isIntersecting) { en.target.querySelector('span').style.width = en.target.dataset.level + '%'; obs.unobserve(en.target); }
}), { threshold: .4 });
document.querySelectorAll('.skill').forEach(s => obs.observe(s));

// 5. Project details modal
const details = {
  lib: ['Library Management System',
    'A web-based application designed to automate daily library operations and replace manual record-keeping. Librarians manage book inventories, register members, and track borrowing and return dates, while students search for available books in real time.',
    'HTML, CSS, Database'],
  port: ['Personal Portfolio Website',
    'A responsive portfolio with a mobile menu, dark/light theme, animated skill bars, project details, and a validated contact form.',
    'HTML, CSS, JavaScript']
};
const modal = document.getElementById('modal');
document.querySelectorAll('[data-modal]').forEach(b => b.addEventListener('click', () => {
  const [t, d, tech] = details[b.dataset.modal];
  document.getElementById('mTitle').textContent = t;
  document.getElementById('mBody').textContent = d;
  document.getElementById('mTech').textContent = 'Technologies: ' + tech;
  modal.showModal();
}));
document.getElementById('mClose').addEventListener('click', () => modal.close());

// 6. Contact form validation
const form = document.getElementById('contactForm');
function check(id, errId, ok, msg) {
  const el = document.getElementById(id), err = document.getElementById(errId);
  err.textContent = ok(el.value.trim()) ? '' : msg;
  el.classList.toggle('bad', !!err.textContent);
  return !err.textContent;
}
form.addEventListener('submit', e => {
  e.preventDefault();
  const a = check('name', 'nameErr', v => v.length >= 2, 'Enter your name (at least 2 characters).');
  const b = check('email', 'emailErr', v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v), 'Enter a valid email address, like name@example.com.');
  const c = check('message', 'msgErr', v => v.length >= 10, 'Write a message of at least 10 characters.');
  const ok = document.getElementById('formOk');
  if (a && b && c) { ok.textContent = 'Message sent. Thank you, I will reply soon.'; form.reset(); }
  else ok.textContent = '';
});
