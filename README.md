# Mavi Insurance — sitio web

Sitio estático (HTML + CSS + JS, sin dependencias). Funciona en Live Server, GitHub Pages, Netlify o abriendo el archivo directo.

## Estructura

```
index.html                      Inicio
404.html                        Página no encontrada
html/principal/                 Nosotros, Asesores, Servicios, Contacto
html/segundario/                FAQs, Ayuda, Soporte
assets/css/mavi.css             Todos los estilos (paleta en :root)
assets/js/layout.js             Header y footer compartidos (se editan aquí una sola vez)
assets/js/main.js               Animaciones, formularios a WhatsApp, buscador de FAQs
images/web/                     Imágenes optimizadas en WebP (las que usa el sitio)
```

## Notas

- **Header y footer**: se editan solo en `assets/js/layout.js`. Cada página lo carga con `data-root` (`./` en la raíz, `../../` en las subcarpetas).
- **Formularios** (Contacto y Soporte): abren WhatsApp con el mensaje armado hacia +1 786 348 7699. No usan API ni claves.
- **Botón "Cotizar este seguro"** en Servicios: prellena el formulario con `contacto.html?servicio=...`.
- **Colores de marca**: `--pink #f48ca3`, `--pink-top #f4a5bb`, `--green #b1e25d`.
