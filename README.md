# Proyecto Web · Portafolio de Mathias Gabriel Apfel

Portafolio personal de cinco páginas hecho con **HTML5, CSS3 y JavaScript**, sin frameworks.
Práctica *M0373_RA2_P2 Projecte Web* del módulo M0373 (Lenguajes de Marcas) de DAM, Institut Eugeni d'Ors.

🔗 **Web publicada:** https://mgapfel.github.io/proyecto-web/
📁 **Repositorio:** https://github.com/mgapfel/proyecto-web

## Páginas

| Página | Contenido |
|---|---|
| `index.html` | Portada: presentación y accesos al resto del sitio |
| `sobre-mi.html` | Perfil, experiencia, formación y competencias |
| `proyectos.html` | Tarjetas de proyectos y tabla de tecnologías |
| `galeria.html` | Galería de 6 imágenes con Flexbox y visor ampliado |
| `contacto.html` | Formulario de contacto con validación HTML5 (demostrativo) |

## Estructura

```
proyecto-web/
├── index.html
├── sobre-mi.html
├── proyectos.html
├── galeria.html
├── contacto.html
├── css/
│   └── styles.css      ← hoja de estilos única y compartida
├── js/
│   └── main.js         ← tema claro/oscuro, menú móvil, visor, formulario
├── imagenes/           ← imágenes de la galería
├── informe/
│   └── informe.pdf     ← informe técnico
└── README.md
```

## Técnicas principales

- Estructura semántica: `header`, `nav`, `main`, `section`, `article`, `aside`, `footer`.
- Maquetación con **Flexbox** (cabecera, portada, tarjetas, barra lateral, galería, formulario, pie).
- Diseño adaptable con media queries para tableta (768px) y móvil (480px).
- Formulario con `required`, `type`, `minlength`, `maxlength` y `pattern`, y estilos `:focus` y `:user-invalid`.
- Accesibilidad: enlace para saltar al contenido, `aria-current`, foco visible, textos `alt`, navegación con teclado.
- Ampliaciones: tema claro/oscuro guardado en `localStorage` y galería con vista ampliada (`<dialog>`).

## Cómo verla

- **En línea:** abre el enlace de la web publicada.
- **En local:** descarga o clona el repositorio y abre `index.html` en el navegador.

```
git clone https://github.com/mgapfel/proyecto-web.git
```

## Nota

El formulario de contacto es **demostrativo**: valida los datos en el navegador, pero no envía el mensaje.

---
© 2026 Mathias Gabriel Apfel
