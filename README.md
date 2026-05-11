# Web profesional — Laura Teixidó Abiol

Sitio estático multipágina para la consulta de psicología de **Laura Teixidó Abiol**, Psicóloga General Sanitaria y Doctora en Medicina Traslacional, especializada en **dolor crónico, enfermedad médica y regulación del sistema nervioso**.

Diseñado para publicarse en **GitHub Pages** sin dependencias ni proceso de build.

---

## Estructura

```
web_laura/
├── index.html              Inicio (hero, especialidades preview, enfoque)
├── especialidades.html     Detalle de áreas + FAQ schema
├── quien-soy.html          Sobre Laura + CV completo (timeline)
├── condiciones.html        Tarifas, modalidades, aviso legal y privacidad
├── blog.html               Listado de artículos (placeholders)
├── contacto.html           Formulario + info de contacto + FAQ
├── 404.html                Página de error
├── robots.txt              Crawlers tradicionales + IA (GPTBot, ClaudeBot, etc.)
├── sitemap.xml             Sitemap para indexación
├── assets/
│   ├── css/styles.css      Estilos (paleta verde pastel)
│   ├── js/main.js          Toggle menú móvil + nav activa
│   └── images/favicon.svg  Favicon
└── data/                   Material fuente (CV PDF)
```

---

## Características

- **Multipágina** para SEO (una URL indexable por sección).
- **Paleta verde pastel** profesional con CTA coral.
- **Datos estructurados Schema.org** (Person, MedicalBusiness, BreadcrumbList, FAQPage, Blog) para Google y motores de IA.
- **Optimización para crawlers de IA**: robots.txt permite GPTBot, ClaudeBot, Google-Extended, PerplexityBot, anthropic-ai, CCBot.
- **Open Graph + Twitter Cards** para compartir en redes.
- **Botón flotante de WhatsApp** con animación pulse.
- **Botón "Pide tu cita"** con `mailto:` a `laurateixido@copc.cat`.
- **Responsive** (menú móvil con toggle accesible).
- **Sin frameworks ni build**: HTML + CSS + un JS de 30 líneas.
- **Contenido especializado en dolor crónico** basado en el CV y el texto de Doctoralia.

---

## Pasos antes de publicar

1. **Reemplazar la URL canónica.** Todos los `<link rel="canonical">`, `og:url` y entradas del sitemap usan el dominio placeholder `https://lurigan.github.io/web_laura/`. Sustitúyelo por la URL final donde se publique.

2. **Configurar el WhatsApp real.** Busca y reemplaza `34000000000` en todos los HTML por el número real (con prefijo internacional sin `+`). Está presente en cada página dentro del enlace `.whatsapp-float` y en `contacto.html`.

3. **Subir foto de Laura.** Coloca una foto profesional en `assets/images/laura.jpg` y reemplaza el bloque `.about-photo-placeholder` en `index.html` y `quien-soy.html` por:
   ```html
   <img src="assets/images/laura.jpg" alt="Laura Teixidó Abiol — Psicóloga Sanitaria" class="about-photo" />
   ```
   (o usa `<img>` dentro del div manteniendo los estilos).

4. **(Opcional) Imagen para Open Graph.** Crea `assets/images/og-cover.jpg` (1200×630) para previews en redes sociales. Ya está referenciada en el JSON-LD de `index.html`.

5. **(Opcional) Dominio personalizado.** Si vas a usar dominio propio, añade un fichero `CNAME` en la raíz con el dominio (ej: `laurateixido.com`).

---

## Publicar en GitHub Pages

1. Crea un repo en GitHub (público) y sube todo el contenido de esta carpeta a la rama `main`.
2. En GitHub: **Settings → Pages**.
3. Source: `Deploy from a branch` → branch `main` → folder `/ (root)`.
4. Guarda. La web estará disponible en pocos minutos en `https://<usuario>.github.io/<repo>/`.

Si usas una página de usuario/organización (`<usuario>.github.io`), la web se publica en la raíz del dominio.

---

## SEO checklist

- [x] Títulos únicos y descriptivos por página.
- [x] Meta descriptions únicas.
- [x] Canonical URLs.
- [x] Open Graph + Twitter cards.
- [x] Schema.org (Person, MedicalBusiness, BreadcrumbList, FAQPage, Blog, ContactPage).
- [x] robots.txt con permiso explícito a crawlers de IA.
- [x] sitemap.xml.
- [x] HTML semántico (`<header>`, `<main>`, `<article>`, `<section>`, `<aside>`, `<footer>`).
- [x] Idioma declarado (`lang="es"`).
- [x] Imágenes con `alt` descriptivo.
- [x] Enlaces externos con `rel="noopener"`.
- [ ] Foto real de Laura (pendiente).
- [ ] URL real del sitio (pendiente).

---

## Personalización rápida

| Elemento | Dónde |
|---|---|
| Color principal | `:root` en `assets/css/styles.css` (`--green-primary`, `--accent`...) |
| Email cita | Buscar `laurateixido@copc.cat` en cada HTML |
| Teléfono WhatsApp | Buscar `34000000000` en cada HTML |
| Tarifas | `condiciones.html`, sección `#tarifas` |
| Artículos del blog | `blog.html`, cards dentro de `.blog-grid` |

---

## Licencia

Contenido propiedad de Laura Teixidó Abiol. Código de la plantilla libre para uso de la titular.
