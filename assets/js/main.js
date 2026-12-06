/* ==========================================================
   MAVI INSURANCE — Interacciones de las páginas
   ========================================================== */
(function () {
  var WA = '17863487699';

  /* ---------- Aparición suave al hacer scroll ---------- */
  var items = document.querySelectorAll('[data-reveal]');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add('is-in'); });
  }

  /* ---------- Contadores (12+, 10+, 1000+) ---------- */
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.querySelectorAll('[data-count]').forEach(function (el) {
    var end = parseInt(el.getAttribute('data-count'), 10);
    var suffix = el.getAttribute('data-suffix') || '';
    if (reduce || !('IntersectionObserver' in window)) { el.textContent = end + suffix; return; }
    var o = new IntersectionObserver(function (en) {
      if (!en[0].isIntersecting) return;
      o.disconnect();
      var t0 = performance.now(), dur = 1400;
      (function tick(t) {
        var p = Math.min((t - t0) / dur, 1);
        var eased = 1 - Math.pow(1 - p, 3);
        el.textContent = Math.round(end * eased) + suffix;
        if (p < 1) requestAnimationFrame(tick);
      })(t0);
    });
    o.observe(el);
  });

  /* ---------- Marquesina de aliados: duplica logos para el loop ---------- */
  document.querySelectorAll('.marquee-track').forEach(function (track) {
    var clone = track.innerHTML;
    track.insertAdjacentHTML('beforeend', clone);
    Array.prototype.slice.call(track.children, track.children.length / 2).forEach(function (n) {
      n.setAttribute('aria-hidden', 'true');
    });
  });

  /* ---------- Formularios que abren WhatsApp ---------- */
  function hora() {
    var d = new Date();
    return d.toLocaleTimeString('es', { hour: '2-digit', minute: '2-digit' });
  }

  document.querySelectorAll('form[data-wa]').forEach(function (form) {
    var tipo = form.getAttribute('data-wa'); // "cotizacion" o "soporte"
    var preview = document.getElementById(form.getAttribute('data-preview'));
    var status = form.querySelector('.form-status');

    function val(name) {
      var el = form.elements[name];
      return el ? el.value.trim() : '';
    }

    function buildMessage() {
      var nombre = val('nombre'), telefono = val('telefono'), msg = val('mensaje');
      var t;
      if (tipo === 'soporte') {
        t = 'Hola Mavi Insurance, soy *' + (nombre || '…') + '* y ya soy cliente.\n' +
            'Necesito ayuda con: *' + (val('solicitud') || '…') + '*';
        if (val('poliza')) t += '\nN.º de póliza: ' + val('poliza');
        if (msg) t += '\n\nDetalle: ' + msg;
      } else {
        t = 'Hola, soy *' + (nombre || '…') + '*.\n' +
            'Me interesa cotizar: *' + (val('servicio') || '…') + '*';
        if (val('estado')) t += '\nVivo en: ' + val('estado');
        if (msg) t += '\n\n' + msg;
      }
      if (telefono) t += '\n\nMi número es: ' + telefono;
      return t;
    }

    function renderPreview() {
      if (!preview) return;
      var touched = ['nombre', 'servicio', 'solicitud', 'mensaje', 'telefono'].some(function (n) { return val(n); });
      var bubble = preview.querySelector('.wa-bubble');
      if (!touched) {
        bubble.classList.add('empty');
        bubble.innerHTML = 'Tu mensaje aparecerá aquí mientras escribes…';
        return;
      }
      bubble.classList.remove('empty');
      // textContent evita inyectar HTML; luego se marcan las negritas de WhatsApp
      var safe = document.createElement('div');
      safe.textContent = buildMessage();
      bubble.innerHTML = safe.innerHTML.replace(/\*(.+?)\*/g, '<strong>$1</strong>') + '<time>' + hora() + '</time>';
    }

    function validate() {
      var ok = true, first = null;
      form.querySelectorAll('[required]').forEach(function (el) {
        var field = el.closest('.field');
        var bad = !el.value.trim();
        if (!bad && el.type === 'tel') bad = el.value.replace(/\D/g, '').length < 7;
        field.classList.toggle('invalid', bad);
        if (bad) { ok = false; if (!first) first = el; }
      });
      if (first) first.focus();
      return ok;
    }

    form.addEventListener('input', function (e) {
      var f = e.target.closest('.field');
      if (f && f.classList.contains('invalid') && e.target.value.trim()) f.classList.remove('invalid');
      renderPreview();
    });
    form.addEventListener('change', renderPreview);

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!validate()) return;
      var url = 'https://wa.me/' + WA + '?text=' + encodeURIComponent(buildMessage());
      var win = window.open(url, '_blank');
      if (win) win.opener = null;
      else window.location.href = url;
      if (status) {
        status.classList.add('show');
        status.focus && status.focus();
      }
    });

    /* Prellenar el servicio desde ?servicio=… (botones "Cotizar" de Servicios) */
    var params = new URLSearchParams(location.search);
    var s = params.get('servicio');
    if (s && form.elements.servicio) {
      Array.prototype.forEach.call(form.elements.servicio.options, function (o) {
        if (o.value === s) form.elements.servicio.value = s;
      });
    }
    renderPreview();
  });

  /* ---------- Buscador de preguntas frecuentes ---------- */
  var search = document.getElementById('faq-search');
  if (search) {
    var faqs = document.querySelectorAll('.faq');
    var groups = document.querySelectorAll('.faq-group');
    var empty = document.querySelector('.faq-empty');
    var norm = function (s) { return s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, ''); };
    search.addEventListener('input', function () {
      var q = norm(search.value.trim());
      var shown = 0;
      faqs.forEach(function (f) {
        var hit = !q || norm(f.textContent).indexOf(q) > -1;
        f.hidden = !hit;
        if (hit) shown++;
        if (q && hit) f.open = true;
        if (!q) f.open = false;
      });
      groups.forEach(function (g) { g.hidden = !g.querySelector('.faq:not([hidden])'); });
      empty.classList.toggle('show', shown === 0);
    });
  }
})();
