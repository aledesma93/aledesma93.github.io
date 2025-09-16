// Año en footer
document.getElementById('year').textContent = new Date().getFullYear();

// Smooth scroll
document.querySelectorAll('a[href^="#"]').forEach(a=>{
  a.addEventListener('click', e=>{
    const id = a.getAttribute('href');
    if(id.length > 1){
      e.preventDefault();
      document.querySelector(id)?.scrollIntoView({behavior:'smooth', block:'start'});
    }
  });
});

const root = document.documentElement;
const saved = localStorage.getItem('theme');

if (saved === 'light' || saved === 'dark') {
  root.setAttribute('data-theme', saved);
} else {
  root.setAttribute('data-theme', 'dark');
}
document.getElementById('themeToggle')?.addEventListener('click', ()=>{
  const current = root.getAttribute('data-theme') || 'dark';
  const next = current === 'dark' ? 'light' : 'dark';
  root.setAttribute('data-theme', next);
  localStorage.setItem('theme', next);
});

// Simulación de envío de formulario
// Simulación de envío de formulario
document.getElementById('sendBtn')?.addEventListener('click', ()=>{
  const name = document.getElementById('name');
  const email = document.getElementById('email');
  const msg = document.getElementById('message');
  const out = document.getElementById('formMsg');

  if(!name.value.trim() || !email.value.trim() || !msg.value.trim()){
    out.textContent = 'Completá todos los campos.';
    return;
  }

  out.textContent = '¡Gracias! Te responderé a la brevedad.';

  // limpiar campos
  name.value = '';
  email.value = '';
  msg.value = '';
});
// Scroll reveal
const io = new IntersectionObserver((entries)=>{
  entries.forEach(e=>{
    if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); }
  });
},{threshold: .12});

document.querySelectorAll('.reveal').forEach(el=>io.observe(el));

// Menú móvil
document.getElementById('menuToggle')?.addEventListener('click', ()=>{
  document.querySelector('.nav')?.classList.toggle('open');
});
