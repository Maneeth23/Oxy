const btn = document.getElementById('menuBtn');
const menu = document.getElementById('menu');
if (btn && menu) btn.addEventListener('click', () => menu.classList.toggle('open'));
