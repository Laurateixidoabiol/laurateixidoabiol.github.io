/**
 * Configuración de artículos del blog.
 *
 * Para publicar o despublicar un artículo: cambia su campo `status`.
 *   "published"   → visible y accesible
 *   "coming-soon" → visible con badge "Próximamente", sin enlace activo
 *
 * Para añadir uno nuevo: copia un objeto, crea el HTML en /blogs/<slug>.html
 * con la plantilla habitual, y añade la entrada aquí.
 *
 * Iconos disponibles: heart | pulse | globe | check | layers | chat
 */
window.BLOGS_DATA = {
  posts: [
    {
      slug: "sensibilizacion-central-dolor-cronico",
      title: "¿Qué es la sensibilización central y por qué amplifica el dolor crónico?",
      excerpt: "El sistema nervioso puede aprender a amplificar las señales de dolor. Comprender este mecanismo es el primer paso para empezar a modular la experiencia dolorosa.",
      category: "Dolor crónico",
      readingTime: "7 min",
      datePublished: "2026-05-10",
      status: "published",
      icon: "heart"
    },
    {
      slug: "sistema-nervioso-dolor-cronico",
      title: "Dolor crónico y sistema nervioso: por qué tu cuerpo sigue en alerta",
      excerpt: "Cuando el sistema nervioso permanece en alerta sostenida, el cuerpo y la mente se desregulan. Cómo entenderlo y empezar a regularlo.",
      category: "Sistema nervioso",
      readingTime: "6 min",
      datePublished: "2026-05-10",
      status: "coming-soon",
      icon: "pulse"
    },
    {
      slug: "somatizaciones-cuerpo-mente",
      title: "Somatizaciones: cuando el cuerpo expresa lo que la mente calla",
      excerpt: "Síntomas físicos reales sin causa orgánica clara. No están «en tu cabeza»: son la respuesta de un cuerpo que necesita ser escuchado de otra manera.",
      category: "Somatizaciones",
      readingTime: "6 min",
      datePublished: "2026-05-10",
      status: "coming-soon",
      icon: "globe"
    },
    {
      slug: "vivir-enfermedad-cronica-impacto-psicologico",
      title: "Vivir con enfermedad crónica: el impacto psicológico que nadie te explica",
      excerpt: "Etapas emocionales, duelo del «yo sano», recursos prácticos y cuándo buscar acompañamiento profesional al recibir un diagnóstico crónico.",
      category: "Enfermedad crónica",
      readingTime: "7 min",
      datePublished: "2026-05-10",
      status: "coming-soon",
      icon: "check"
    },
    {
      slug: "fibromialgia-abordaje-psicologico",
      title: "Fibromialgia y abordaje psicológico: qué dice la evidencia",
      excerpt: "La psicoterapia especializada figura entre las intervenciones con mayor respaldo en las guías clínicas internacionales. Por qué y qué cabe esperar.",
      category: "Fibromialgia",
      readingTime: "7 min",
      datePublished: "2026-05-10",
      status: "coming-soon",
      icon: "layers"
    },
    {
      slug: "kinesiofobia-miedo-dolor",
      title: "Kinesiofobia: por qué evitar el movimiento empeora el dolor crónico",
      excerpt: "El miedo al dolor mantiene y amplifica la experiencia dolorosa. El círculo evitación-discapacidad y cómo se rompe.",
      category: "Dolor crónico",
      readingTime: "6 min",
      datePublished: "2026-05-10",
      status: "coming-soon",
      icon: "chat"
    }
  ]
};
