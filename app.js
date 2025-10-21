// ==================== WhatsApp CTA ====================
// Mensaje prellenado con datos reales del negocio
const PHONE = "527299643851";
const BASE_MSG = `Hola Beauty&Glam Studio 👋 
Quiero agendar una cita.
Nombre: 
Servicio: 
Fecha y hora: 
Ubicación: Circuito Exterior Metropolitano 325, Metepec.`;

function buildWA(message = BASE_MSG) {
  return `https://wa.me/${PHONE}?text=${encodeURIComponent(message)}`;
}

// Vincula todos los botones de reserva al mismo enlace
const ctas = ["ctaHeader", "ctaHero", "ctaPromo", "ctaUbicacion", "waFab"]
  .map(id => document.getElementById(id))
  .filter(Boolean);

ctas.forEach(a => a.setAttribute("href", buildWA()));

// ==================== Menú Responsive ====================
const toggle = document.querySelector(".nav__toggle");
const menu = document.getElementById("menu");

if (toggle && menu) {
  toggle.addEventListener("click", () => {
    const open = menu.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", String(open));
  });

  // Cierra el menú al hacer clic en un enlace
  menu.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      menu.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
    });
  });
}

// ==================== Año dinámico en footer ====================
const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = new Date().getFullYear();

// ==================== Scroll suave (fallback JS) ====================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener("click", e => {
    const id = anchor.getAttribute("href");
    const el = document.querySelector(id);
    if (el) {
      e.preventDefault();
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });
});

// ==================== Accesibilidad / UX ====================
// Cierra el menú si el usuario toca fuera del área
document.addEventListener("click", e => {
  if (
    menu &&
    menu.classList.contains("is-open") &&
    !menu.contains(e.target) &&
    !toggle.contains(e.target)
  ) {
    menu.classList.remove("is-open");
    toggle.setAttribute("aria-expanded", "false");
  }
});

// Prevenir duplicado de clics rápidos en botones WhatsApp
ctas.forEach(btn => {
  btn.addEventListener("click", e => {
    btn.setAttribute("aria-busy", "true");
    setTimeout(() => btn.removeAttribute("aria-busy"), 1000);
  });
});
// ====== Reserva: correo y WhatsApp ======
const form = document.getElementById("formReserva");
const btnWA = document.getElementById("btnReservaWA");

function formValues() {
  return {
    nombre: document.getElementById("rNombre")?.value.trim(),
    servicio: document.getElementById("rServicio")?.value,
    fecha: document.getElementById("rFecha")?.value,
    hora: document.getElementById("rHora")?.value,
    notas: document.getElementById("rNotas")?.value.trim()
  };
}

function validate(values){
  const fields = ["rNombre","rServicio","rFecha","rHora"];
  let ok = true;
  fields.forEach(id=>{
    const el = document.getElementById(id);
    const err = document.querySelector(`.err[data-for="${id}"]`);
    if(el && !el.value){
      ok = false;
      err && (err.textContent = "Campo obligatorio");
      el.setAttribute("aria-invalid","true");
    }else{
      err && (err.textContent = "");
      el && el.removeAttribute("aria-invalid");
    }
  });
  return ok;
}

// Enviar por correo (mailto)
if (form) {
  form.addEventListener("submit", e => {
    e.preventDefault();
    const v = formValues();
    if(!validate(v)) return;

    const subject = encodeURIComponent(`Reserva: ${v.servicio} — ${v.nombre}`);
    const body = encodeURIComponent(
`Hola Beauty&Glam Studio,
Quisiera reservar:

Nombre: ${v.nombre}
Servicio: ${v.servicio}
Fecha y hora: ${v.fecha} ${v.hora}
Notas: ${v.notas || "-"}

Ubicación preferida: Circuito Exterior Metropolitano 325, Metepec.`
    );

    // Cambia el correo si deseas otro destino:
    window.location.href = `mailto:fannypaonc78@gmail.com?subject=${subject}&body=${body}`;
  });
}

// Enviar por WhatsApp con datos del formulario
if (btnWA) {
  btnWA.addEventListener("click", () => {
    const v = formValues();
    if(!validate(v)) return;

    const msg = `Hola Beauty&Glam Studio 👋
Quiero agendar una cita.

Nombre: ${v.nombre}
Servicio: ${v.servicio}
Fecha y hora: ${v.fecha} ${v.hora}
Notas: ${v.notas || "-"}

Dirección: Circuito Exterior Metropolitano 325, Metepec.`;

    window.open(buildWA(msg), "_blank", "noopener");
  });
}
// === CTA por servicio (usa buildWA existente) ===
document.querySelectorAll('.btn-reservar').forEach(btn=>{
  btn.addEventListener('click', e=>{
    e.preventDefault();
    const servicio = btn.dataset.service || 'Servicio';
    const msg = `Hola Beauty&Glam Studio 👋
Quiero agendar una cita.

Servicio: ${servicio}
Fecha y hora: 
Nombre: `;
    window.open(buildWA(msg), '_blank', 'noopener');
  });
});

// === Navegación carrusel (móvil) ===
const scroller = document.querySelector('.services__scroller');
const prev = document.querySelector('.services__controls .prev');
const next = document.querySelector('.services__controls .next');
if (scroller && prev && next){
  const step = () => Math.round(scroller.clientWidth * 0.9);
  prev.addEventListener('click', ()=> scroller.scrollBy({left:-step(), behavior:'smooth'}));
  next.addEventListener('click', ()=> scroller.scrollBy({left: step(), behavior:'smooth'}));
}
// === Carrusel horizontal (móvil) ===
const galScroller = document.querySelector('.gallery__scroller');
const gPrev = document.querySelector('.gal-btn.prev');
const gNext = document.querySelector('.gal-btn.next');
if (galScroller && gPrev && gNext) {
  const step = () => Math.round(galScroller.clientWidth * 0.9);
  gPrev.addEventListener('click', () => galScroller.scrollBy({ left: -step(), behavior: 'smooth' }));
  gNext.addEventListener('click', () => galScroller.scrollBy({ left: step(), behavior: 'smooth' }));
}

// === Lightbox / visor fullscreen robusto ===
const lb = document.getElementById('lightbox');
const lbImg = document.getElementById('lightbox-img');
const lbCap = document.getElementById('lightbox-caption');
const lbClose = lb?.querySelector('.close');

function openLightbox(src, alt){
  if (!lb || !lbImg) return;

  // Estado inicial
  lb.classList.add('is-open');
  lb.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden'; // bloquear scroll fondo
  lbImg.classList.remove('is-ready');
  lbImg.removeAttribute('src');

  // Cargar imagen y luego mostrar transición
  const tmp = new Image();
  tmp.onload = () => {
    lbImg.src = src;
    lbImg.alt = alt || '';
    lbCap && (lbCap.textContent = alt || '');
    requestAnimationFrame(()=> lbImg.classList.add('is-ready'));
  };
  tmp.onerror = () => {
    // fallback: cerrar si falla
    closeLightbox();
  };
  tmp.src = src;
}

function closeLightbox(){
  if (!lb || !lbImg) return;
  lb.classList.remove('is-open');
  lb.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
  lbImg.classList.remove('is-ready');
  // Limpieza del src para liberar memoria en móviles
  setTimeout(()=> { lbImg.removeAttribute('src'); }, 200);
}

// Abrir al hacer click en cualquier imagen de la galería
document.querySelectorAll('.gallery__item img').forEach(img=>{
  img.addEventListener('click', ()=>{
    openLightbox(img.currentSrc || img.src, img.alt);
  });
});

// Cerrar: botón, click fuera y ESC
lbClose?.addEventListener('click', closeLightbox);
lb?.addEventListener('click', (e)=>{
  if (e.target === lb) closeLightbox(); // click fondo
});
document.addEventListener('keydown', (e)=>{
  if (e.key === 'Escape' && lb?.classList.contains('is-open')) {
    closeLightbox();
  }
});


