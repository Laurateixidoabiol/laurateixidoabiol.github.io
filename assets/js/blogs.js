// Render del listado de blog desde window.BLOGS_DATA (definido en blogs/blogs-data.js)
// No usa fetch para que funcione también al abrir el sitio con file://

const ICONS = {
  heart:  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z"/></svg>',
  pulse:  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>',
  globe:  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15.3 15.3 0 010 20M12 2a15.3 15.3 0 000 20"/></svg>',
  check:  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M3 12a9 9 0 1018 0 9 9 0 00-18 0z"/><path d="M9 12l2 2 4-4"/></svg>',
  layers: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5M2 12l10 5 10-5"/></svg>',
  chat:   '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M21 11.5a8.38 8.38 0 01-.9 3.8 8.5 8.5 0 01-7.6 4.7 8.38 8.38 0 01-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 01-.9-3.8 8.5 8.5 0 014.7-7.6 8.38 8.38 0 013.8-.9h.5a8.48 8.48 0 018 8v.5z"/></svg>'
};

function renderCard(post, basePath) {
  const isPublished = post.status === 'published';
  const icon = ICONS[post.icon] || ICONS.heart;
  const href = isPublished ? `${basePath}blogs/${post.slug}.html` : '#';
  const cardClass = isPublished ? 'blog-card' : 'blog-card coming-soon';
  const linkText = isPublished ? 'Leer artículo →' : 'Próximamente';
  const inner = `
    <div class="blog-card-image" aria-hidden="true">${icon}</div>
    <div class="blog-card-body">
      <div class="blog-card-meta">${post.category} · ${post.readingTime}</div>
      <h3>${post.title}</h3>
      <p>${post.excerpt}</p>
      <span class="blog-card-link">${linkText}</span>
    </div>`;

  if (isPublished) {
    return `<article class="${cardClass}">
      <a href="${href}" style="text-decoration:none;color:inherit;display:flex;flex-direction:column;height:100%">${inner}</a>
    </article>`;
  }
  return `<article class="${cardClass}" aria-disabled="true">${inner}</article>`;
}

document.addEventListener('DOMContentLoaded', () => {
  const container = document.querySelector('[data-blog-grid]');
  if (!container) return;
  const data = window.BLOGS_DATA;
  if (!data || !Array.isArray(data.posts)) {
    console.error('BLOGS_DATA no está definido. Asegúrate de cargar blogs/blogs-data.js antes que blogs.js');
    return;
  }
  const basePath = container.dataset.basePath || '';
  // Filtrar los posts con status "hidden" (no se muestran en la web)
  const visible = data.posts.filter(p => p.status !== 'hidden');
  container.innerHTML = visible.map(p => renderCard(p, basePath)).join('');
});
