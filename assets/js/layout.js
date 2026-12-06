/* ==========================================================
   MAVI INSURANCE — Header y footer compartidos
   Se insertan sin fetch(), así funcionan en Live Server,
   GitHub Pages, Netlify y abriendo el archivo directo.
   Uso: <script src="RUTA/assets/js/layout.js" data-root="RUTA/"></script>
   ========================================================== */
(function () {
  var script = document.currentScript;
  var ROOT = (script && script.getAttribute('data-root')) || './';
  var page = document.body.getAttribute('data-page') || '';
  var WA = '17863487699';
  var WA_TEXT = encodeURIComponent('Hola Mavi Insurance, quisiera recibir asesoría sobre un seguro.');

  document.documentElement.classList.add('js');

  function url(path) { return ROOT + path; }
  function active(id) { return page === id ? ' class="active" aria-current="page"' : ''; }

  var social =
    '<a href="https://wa.me/' + WA + '" target="_blank" rel="noopener" aria-label="WhatsApp"><i class="fab fa-whatsapp"></i></a>' +
    '<a href="https://www.instagram.com/maviinsurance/" target="_blank" rel="noopener" aria-label="Instagram"><i class="fab fa-instagram"></i></a>' +
    '<a href="https://www.facebook.com/profile.php?id=61571614533844" target="_blank" rel="noopener" aria-label="Facebook"><i class="fab fa-facebook-f"></i></a>';

  var header =
    '<a class="skip-link" href="#contenido">Saltar al contenido</a>' +
    '<nav class="navbar-top" aria-label="Enlaces de ayuda">' +
      '<div class="top-left">' +
        '<a href="' + url('html/segundario/FAQs.html') + '"' + active('faqs') + '>FAQs</a><span aria-hidden="true">|</span>' +
        '<a href="' + url('html/segundario/ayuda.html') + '"' + active('ayuda') + '>Ayuda</a><span aria-hidden="true">|</span>' +
        '<a href="' + url('html/segundario/soporte.html') + '"' + active('soporte') + '>Soporte</a>' +
      '</div>' +
      '<div class="top-right">' + social + '</div>' +
    '</nav>' +
    '<nav class="navbar-bottom" id="navbar" aria-label="Navegación principal">' +
      '<ul class="nav-left">' +
        '<li><a href="' + url('index.html') + '"' + active('inicio') + '>Inicio</a></li>' +
        '<li><a href="' + url('html/principal/nosotros.html') + '"' + active('nosotros') + '>Nosotros</a></li>' +
        '<li><a href="' + url('html/principal/asesores.html') + '"' + active('asesores') + '>Asesores</a></li>' +
      '</ul>' +
      '<a class="brand" href="' + url('index.html') + '" aria-label="Mavi Insurance, ir al inicio">' +
        '<img class="brand-mark" src="' + url('images/web/logo-mavi.webp') + '" alt="" width="28" height="46">' +
        'Mavi <span class="cream">Insurance</span>' +
      '</a>' +
      '<ul class="nav-right">' +
        '<li><a href="' + url('html/principal/servicios.html') + '"' + active('servicios') + '>Servicios</a></li>' +
        '<li><a href="' + url('html/principal/contacto.html') + '"' + active('contacto') + '>Contacto</a></li>' +
      '</ul>' +
      '<button class="menu-toggle" type="button" aria-expanded="false" aria-controls="menu-movil" aria-label="Abrir menú">' +
        '<span class="menu-icon" aria-hidden="true"><span></span><span></span></span>' +
      '</button>' +
      '<div class="mobile-menu" id="menu-movil" hidden>' +
        '<ul class="mobile-links">' +
          '<li><a href="' + url('index.html') + '"' + active('inicio') + '><i class="fa-solid fa-house"></i>Inicio<i class="fa-solid fa-chevron-right chev"></i></a></li>' +
          '<li><a href="' + url('html/principal/nosotros.html') + '"' + active('nosotros') + '><i class="fa-solid fa-heart"></i>Nosotros<i class="fa-solid fa-chevron-right chev"></i></a></li>' +
          '<li><a href="' + url('html/principal/asesores.html') + '"' + active('asesores') + '><i class="fa-solid fa-user-tie"></i>Asesores<i class="fa-solid fa-chevron-right chev"></i></a></li>' +
          '<li><a href="' + url('html/principal/servicios.html') + '"' + active('servicios') + '><i class="fa-solid fa-shield-heart"></i>Servicios<i class="fa-solid fa-chevron-right chev"></i></a></li>' +
          '<li><a href="' + url('html/principal/contacto.html') + '"' + active('contacto') + '><i class="fa-solid fa-envelope-open-text"></i>Contacto<i class="fa-solid fa-chevron-right chev"></i></a></li>' +
        '</ul>' +
        '<div class="mobile-chips">' +
          '<a href="' + url('html/segundario/FAQs.html') + '"' + active('faqs') + '>FAQs</a>' +
          '<a href="' + url('html/segundario/ayuda.html') + '"' + active('ayuda') + '>Ayuda</a>' +
          '<a href="' + url('html/segundario/soporte.html') + '"' + active('soporte') + '>Soporte</a>' +
        '</div>' +
        '<a class="btn btn-green btn-block" href="https://wa.me/' + WA + '?text=' + WA_TEXT + '" target="_blank" rel="noopener"><i class="fab fa-whatsapp"></i>Escríbenos por WhatsApp</a>' +
      '</div>' +
    '</nav>' +
    '<div class="menu-backdrop" hidden></div>';

  document.body.insertAdjacentHTML('afterbegin', header);

  /* ---------- Menú móvil ---------- */
  var navbar = document.getElementById('navbar');
  var toggle = navbar.querySelector('.menu-toggle');
  var menu = document.getElementById('menu-movil');
  var backdrop = document.querySelector('.menu-backdrop');
  var closeTimer;

  function openMenu() {
    clearTimeout(closeTimer);
    menu.hidden = false; backdrop.hidden = false;
    requestAnimationFrame(function () {
      navbar.classList.add('menu-open');
    });
    toggle.setAttribute('aria-expanded', 'true');
    toggle.setAttribute('aria-label', 'Cerrar menú');
    document.documentElement.classList.add('no-scroll');
  }
  function closeMenu(focusToggle) {
    navbar.classList.remove('menu-open');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'Abrir menú');
    document.documentElement.classList.remove('no-scroll');
    closeTimer = setTimeout(function () { menu.hidden = true; backdrop.hidden = true; }, 220);
    if (focusToggle) toggle.focus();
  }
  toggle.addEventListener('click', function () {
    toggle.getAttribute('aria-expanded') === 'true' ? closeMenu() : openMenu();
  });
  backdrop.addEventListener('click', function () { closeMenu(); });
  menu.addEventListener('click', function (e) { if (e.target.closest('a')) closeMenu(); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') closeMenu(true);
  });
  window.matchMedia('(min-width: 961px)').addEventListener('change', function (mq) {
    if (mq.matches && toggle.getAttribute('aria-expanded') === 'true') closeMenu();
  });

  /* Sombra más marcada cuando el menú queda fijo arriba */
  var onScroll = function () { navbar.classList.toggle('is-stuck', window.scrollY > 90); };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- Footer ---------- */
  var year = new Date().getFullYear();
  var footer =
    '<section class="cta-band" aria-labelledby="cta-titulo">' +
      '<div class="container cta-inner">' +
        '<div>' +
          '<p class="eyebrow eyebrow-light">Estamos para ayudarte</p>' +
          '<h2 id="cta-titulo">¿Tienes dudas sobre tu cobertura?</h2>' +
          '<p>Cuéntanos tu caso por WhatsApp y una asesora te responde con opciones claras.</p>' +
        '</div>' +
        '<div class="cta-actions">' +
          '<a class="btn btn-green" href="https://wa.me/' + WA + '?text=' + WA_TEXT + '" target="_blank" rel="noopener"><i class="fab fa-whatsapp"></i>Hablar con una asesora</a>' +
          '<a class="btn btn-ghost-light" href="' + url('html/principal/contacto.html') + '">Dejar mis datos</a>' +
        '</div>' +
      '</div>' +
    '</section>' +
    '<footer class="site-footer">' +
      '<div class="container footer-grid">' +
        '<div class="footer-brand">' +
          '<a class="footer-logo" href="' + url('index.html') + '">Mavi <span>Insurance</span></a>' +
          '<p>Asesoría de seguros personalizada para personas, familias y empresas.</p>' +
          '<div class="footer-social">' + social + '</div>' +
        '</div>' +
        '<div class="footer-col">' +
          '<h4>Páginas</h4>' +
          '<ul>' +
            '<li><a href="' + url('index.html') + '">Inicio</a></li>' +
            '<li><a href="' + url('html/principal/nosotros.html') + '">Nosotros</a></li>' +
            '<li><a href="' + url('html/principal/asesores.html') + '">Asesores</a></li>' +
            '<li><a href="' + url('html/principal/servicios.html') + '">Servicios</a></li>' +
            '<li><a href="' + url('html/principal/contacto.html') + '">Contacto</a></li>' +
          '</ul>' +
        '</div>' +
        '<div class="footer-col">' +
          '<h4>Ayuda</h4>' +
          '<ul>' +
            '<li><a href="' + url('html/segundario/FAQs.html') + '">Preguntas frecuentes</a></li>' +
            '<li><a href="' + url('html/segundario/ayuda.html') + '">Centro de ayuda</a></li>' +
            '<li><a href="' + url('html/segundario/soporte.html') + '">Soporte a clientes</a></li>' +
          '</ul>' +
        '</div>' +
        '<div class="footer-col">' +
          '<h4>Contacto</h4>' +
          '<ul>' +
            '<li><a href="tel:+17863487699"><i class="fa-solid fa-phone"></i>+1 (786) 348-7699</a></li>' +
            '<li><a href="https://wa.me/' + WA + '" target="_blank" rel="noopener"><i class="fab fa-whatsapp"></i>WhatsApp</a></li>' +
            '<li><a href="https://www.instagram.com/maviinsurance/" target="_blank" rel="noopener"><i class="fab fa-instagram"></i>@maviinsurance</a></li>' +
          '</ul>' +
        '</div>' +
      '</div>' +
      '<div class="container footer-bottom">' +
        '<p>© ' + year + ' Mavi Insurance. Todos los derechos reservados.</p>' +
      '</div>' +
    '</footer>' +
    (page !== 'contacto' && page !== 'soporte'
      ? '<a class="wa-float" href="https://wa.me/' + WA + '?text=' + WA_TEXT + '" target="_blank" rel="noopener" aria-label="Escribir por WhatsApp"><i class="fab fa-whatsapp"></i></a>'
      : '');

  function addFooter() { document.body.insertAdjacentHTML('beforeend', footer); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', addFooter);
  else addFooter();
})();
