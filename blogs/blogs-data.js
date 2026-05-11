/**
 * Configuración de artículos del blog.
 *
 * Para gestionar la visibilidad de un artículo: cambia su campo `status`.
 *   "published"   → visible y accesible
 *   "coming-soon" → visible con badge "Próximamente", sin enlace activo
 *   "hidden"      → NO se muestra en el listado (borrador interno o pendiente de revisión)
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
    },

    // ===== Borradores ocultos (no se muestran en el listado) =====

    {
      slug: "pain-reprocessing-therapy",
      title: "Pain Reprocessing Therapy (PRT): reprocesar el dolor desde el cerebro",
      excerpt: "Una intervención psicológica emergente con base neurocientífica para el dolor crónico. Fundamento, evidencia, indicaciones y limitaciones.",
      category: "Dolor crónico",
      readingTime: "8 min",
      datePublished: "2026-05-11",
      status: "hidden",
      icon: "heart"
    },
    {
      slug: "cuidadores-dolor-cronico",
      title: "Cuidadores y dolor crónico: el impacto invisible",
      excerpt: "Convivir con dolor crónico o enfermedad médica de un ser querido afecta de forma profunda a quien acompaña. Fenómenos clínicos, impacto en la relación y vías de corregulación.",
      category: "Familiares y cuidadores",
      readingTime: "7 min",
      datePublished: "2026-05-11",
      status: "hidden",
      icon: "chat"
    },
    {
      slug: "long-covid-secuelas-psicologicas",
      title: "Long COVID: secuelas neurocognitivas y emocionales",
      excerpt: "El COVID persistente combina afectación física, cognitiva y emocional. Cómo se expresa, por qué se desregula el sistema nervioso y qué puede aportar la intervención psicológica.",
      category: "Enfermedad crónica",
      readingTime: "8 min",
      datePublished: "2026-05-11",
      status: "hidden",
      icon: "check"
    },
    {
      slug: "pots-disautonomia-psicologia",
      title: "POTS y disautonomía: el componente psicológico, sin psicologizar",
      excerpt: "La disautonomía y el POTS no son trastornos psicológicos, pero la intervención psicológica especializada puede aportar herramientas concretas para vivir mejor con ellos.",
      category: "Disautonomía",
      readingTime: "7 min",
      datePublished: "2026-05-11",
      status: "hidden",
      icon: "pulse"
    },
    {
      slug: "encefalomielitis-miatica-sfc",
      title: "EM/SFC: más allá del cansancio · qué puede aportar la psicología",
      excerpt: "La encefalomielitis miálgica y el síndrome de fatiga crónica no son cansancio. Definición clínica, malestar postesfuerzo y papel honesto de la psicología.",
      category: "Enfermedad crónica",
      readingTime: "8 min",
      datePublished: "2026-05-11",
      status: "hidden",
      icon: "pulse"
    },
    {
      slug: "trauma-dolor-cronico-emdr",
      title: "Trauma y dolor crónico: la huella del cuerpo y el papel del EMDR",
      excerpt: "La relación entre trauma y dolor crónico está documentada por la investigación. Cómo se manifiesta y qué puede aportar el EMDR en un abordaje integrativo.",
      category: "Trauma",
      readingTime: "8 min",
      datePublished: "2026-05-11",
      status: "hidden",
      icon: "globe"
    },
    {
      slug: "catastrofizacion-dolor",
      title: "Catastrofización del dolor: qué es, por qué importa y cómo se trabaja",
      excerpt: "Uno de los predictores psicológicos más robustos en dolor crónico. Sus tres componentes, por qué aparece y cómo se modula en terapia.",
      category: "Dolor crónico",
      readingTime: "7 min",
      datePublished: "2026-05-11",
      status: "hidden",
      icon: "layers"
    },
    {
      slug: "tca-enfermedad-cronica",
      title: "TCA y enfermedad crónica: la otra cara de la conexión cuerpo-mente",
      excerpt: "Una relación bidireccional y a menudo silenciosa entre trastornos de la conducta alimentaria y patología médica crónica. Indicadores, riesgos y abordaje.",
      category: "TCA",
      readingTime: "8 min",
      datePublished: "2026-05-11",
      status: "hidden",
      icon: "heart"
    },
    {
      slug: "sueno-dolor-cronico",
      title: "Sueño y dolor crónico: por qué el descanso modula la percepción del dolor",
      excerpt: "Relación bidireccional, evidencia disponible y abordaje específico de los trastornos del sueño asociados al dolor crónico, incluida la TCC-I.",
      category: "Dolor crónico",
      readingTime: "7 min",
      datePublished: "2026-05-11",
      status: "hidden",
      icon: "check"
    },
    {
      slug: "pacing-energia-enfermedad-cronica",
      title: "Pacing: el arte de dosificar la energía en enfermedad crónica",
      excerpt: "El pacing es uno de los pilares del manejo en fibromialgia, EM/SFC, Long COVID y otros cuadros con fatiga. Qué es, qué no es y cómo aplicarlo.",
      category: "Enfermedad crónica",
      readingTime: "8 min",
      datePublished: "2026-05-11",
      status: "hidden",
      icon: "layers"
    }
  ]
};
