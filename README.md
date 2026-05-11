# Laura Teixidó Abiol · Psicología

Sitio web profesional de **Laura Teixidó Abiol**, Psicóloga General Sanitaria (Col. 24.135) y Doctora en Medicina Traslacional, especializada en **dolor crónico, enfermedad médica y regulación del sistema nervioso**.

Sitio estático, sin dependencias ni build, pensado para desplegarse en GitHub Pages.

## Stack

HTML5 semántico · CSS vanilla (paleta verde pastel) · JavaScript sin frameworks.

## Estructura

```text
.
├── index.html              · Inicio
├── especialidades.html     · Dolor crónico, enfermedad médica, disautonomía, somatizaciones, ansiedad, trauma, TCA
├── quien-soy.html          · Perfil profesional y trayectoria
├── condiciones.html        · Modalidades de consulta y tarifas
├── blog.html               · Listado de artículos (render dinámico desde JSON)
├── contacto.html           · Formulario y datos de contacto
├── 404.html
├── robots.txt              · Permite también crawlers de IA (GPTBot, ClaudeBot, etc.)
├── sitemap.xml
├── blogs/
│   ├── blogs-data.js       · Configuración de artículos (status: published | coming-soon)
│   └── *.html              · Artículos individuales
└── assets/
    ├── css/styles.css
    ├── js/main.js          · Menú móvil
    ├── js/blogs.js         · Render del listado de blog desde blogs-data.js
    └── images/
```

## SEO y datos estructurados

- Schema.org JSON-LD: `Person`, `MedicalBusiness`, `WebSite`, `BreadcrumbList`, `FAQPage`, `Blog`, `BlogPosting`, `ContactPage`, `PriceSpecification`.
- Meta `title`, `description` y `canonical` únicos por página.
- Open Graph y Twitter Cards.
- `robots.txt` y `sitemap.xml`.
- HTML semántico con jerarquía de encabezados consistente.

## Gestión del blog

Los artículos se listan dinámicamente desde [`blogs/blogs-data.js`](blogs/blogs-data.js). Para publicar o despublicar un artículo, cambia su campo `status`:

```js
{
  slug: "sensibilizacion-central-dolor-cronico",
  status: "published"   // o "coming-soon"
}
```

Los artículos con `coming-soon` se muestran bloqueados con un badge, sin enlace activo. Se usa un archivo `.js` (no JSON) para que el listado funcione también al abrir el sitio directamente con `file://`, sin servidor.

## Despliegue en GitHub Pages

1. Subir el repositorio a GitHub.
2. **Settings → Pages → Source**: `Deploy from a branch`, rama `main`, carpeta `/ (root)`.
3. La web queda disponible en `https://<usuario>.github.io/<repo>/`.

Para usar un dominio propio, añade un archivo `CNAME` en la raíz con el dominio.

## Personalización

| Elemento | Ubicación |
| --- | --- |
| Paleta de color | `:root` en `assets/css/styles.css` |
| Email de contacto | `laurateixido@copc.cat` (búsqueda global) |
| WhatsApp | número en `wa.me/...` (búsqueda global) |
| Tarifas | `condiciones.html` |
| Artículos del blog | `blogs/blogs.json` + `blogs/*.html` |

## Licencia

Contenido (textos, imágenes, marca personal) © Laura Teixidó Abiol. Todos los derechos reservados.
Código de la plantilla disponible para uso de la titular del sitio.
