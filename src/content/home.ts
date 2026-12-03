export interface NamedDescription {
  name: string;
  description: string;
}

export interface HomeContent {
  hero: {
    title: string;
    lead: string;
  };
  surveillance: {
    title: string;
    body: string[];
    types: NamedDescription[];
  };
  cycle: {
    title: string;
    steps: NamedDescription[];
  };
  radar: {
    title: string;
    body: string[];
    rings: NamedDescription[];
  };
  trajectory: {
    title: string;
    body: string[];
  };
  uses: {
    title: string;
    items: string[];
  };
}

export const homeContent: HomeContent = {
  // Diapositivas: "Taller de Prospectiva y Vigilancia: Herramientas para fortalecimiento de la pertinencia y calidad de la FPI" y "Agenda"
  hero: {
    title: "Prospectiva y Vigilancia Científico-Tecnológica para el fortalecimiento de la FPI",
    lead: "Metodología basada en los lineamientos del sistema PREVIOS del SENA para anticipar cambios del entorno, reducir la incertidumbre y orientar decisiones que fortalezcan la pertinencia, calidad y transformación de la Formación Profesional Integral en el CEET.",
  },

  // Diapositiva: "¿Qué es la vigilancia científico-tecnológica?"
  surveillance: {
    title: "¿Qué es la vigilancia científico-tecnológica?",
    body: [
      "Es un proceso sistemático, selectivo y permanente de búsqueda, análisis y difusión de información científica y tecnológica del entorno, que la convierte en conocimiento útil para anticipar cambios, reducir riesgos y apoyar la toma de decisiones del Centro de Formación.",
      "El ejercicio se sustenta en los marcos normativos UNE 166006:2018 (sistema de vigilancia e inteligencia para la gestión de la I+D+i), ISO 56006:2021 (gestión de la inteligencia en innovación) e ISO 16290:2013 (niveles de madurez tecnológica TRL 1–9).",
    ],
    types: [
      {
        name: "Científica",
        description: "Publicaciones, autores y producción de conocimiento científico.",
      },
      {
        name: "Tecnológica",
        description: "Patentes, estándares y tecnologías emergentes del sector.",
      },
      {
        name: "Competitiva",
        description: "Actores, aliados estratégicos y dinámica del sector productivo.",
      },
      {
        name: "De entorno",
        description: "Factores PESTEL / STEEP y señales regulatorias del entorno.",
      },
    ],
  },

  // Diapositiva: "El ciclo metodológico: fases y productos de la vigilancia"
  cycle: {
    title: "El ciclo metodológico de la vigilancia",
    steps: [
      {
        name: "Pre-vigilancia",
        description: "Planeación del ejercicio de vigilancia.",
      },
      {
        name: "1. Recolección documental",
        description: "Búsquedas estructuradas en bases científicas y de patentes.",
      },
      {
        name: "2. Análisis de patrones y prospectiva",
        description: "Construcción del mapa tecnológico.",
      },
      {
        name: "3. Vigilancia científica",
        description: "Análisis bibliométricos sobre publicaciones.",
      },
      {
        name: "4. Vigilancia tecnológica",
        description: "Caracterización de familias de patentes.",
      },
      {
        name: "5. Diagnóstico de brechas",
        description: "Identificación de las asimetrías tecnológicas del Centro.",
      },
      {
        name: "6. Síntesis estratégica",
        description: "Elaboración de conclusiones y recomendaciones.",
      },
      {
        name: "7. Consolidación de resultados",
        description:
          "Entrega del Informe de Vigilancia Científico-Tecnológica, los Radares Tecnológicos y el Mapa de Trayectoria Tecnológica.",
      },
    ],
  },

  // Diapositiva: "Vigilancia tecnológica: radar y madurez TRL"
  radar: {
    title: "Radar tecnológico y madurez TRL",
    body: [
      "Los radares tecnológicos tipo Gartner ubican cada tecnología según su nivel de madurez TRL (ISO 16290:2013) y su anillo de prioridad, con actualización periódica.",
      "El color codifica la madurez tecnológica y el estado normativo de cada tendencia, no su urgencia formativa; la prioridad resulta de cruzar el nivel de madurez con la severidad de la brecha identificada en el Mapa de Trayectoria Tecnológica.",
      "Los rangos TRL que se muestran aquí son la referencia general de la metodología; cada radar indica en su leyenda los rangos de su área.",
    ],
    rings: [
      {
        name: "Adoptar (TRL 7–9 · madurez plena)",
        description: "Adopción inmediata: diseño curricular y equipos.",
      },
      {
        name: "Probar (TRL 5–6 · aplicación escalable)",
        description: "Vigilancia semestral y cursos complementarios.",
      },
      {
        name: "Evaluar (TRL 3–4 · aplicación focal)",
        description: "Capacitación a instructores y pilotos formativos.",
      },
      {
        name: "Monitorear (TRL 1–2 · en investigación)",
        description: "Monitoreo estratégico.",
      },
    ],
  },

  // Diapositivas: "¿Qué es un Mapa de Trayectoria Tecnológica?" y "Arquitectura del MTT: cuatro capas en el tiempo"
  trajectory: {
    title: "Mapa de Trayectoria Tecnológica (MTT)",
    body: [
      "Herramienta normativa de planificación estratégica y prospectiva que representa la evolución esperada de un conjunto de tecnologías en el tiempo, conectando las necesidades del entorno con las capacidades y recursos necesarios para responderlas.",
      "Integra los resultados del Informe de VCyT y de los Radares Tecnológicos para mostrar qué tecnología llega, cuándo y qué infraestructura, talento y alianzas deben estar listas para recibirla.",
      "Se estructura por direccionador en cuatro capas —Tecnologías, Infraestructura, Talento e I+D+i, y Alianzas— sobre un horizonte temporal que va desde el presente hasta 5–10 años.",
    ],
  },

  // Diapositiva: "Alcance"
  uses: {
    title: "Alcance para la toma de decisiones",
    items: [
      "Actualización del perfil de los instructores.",
      "Creación, actualización y/o eliminación de programas de formación.",
      "Modernización de la infraestructura física y tecnológica.",
      "Identificación de tecnologías y ocupaciones emergentes.",
      "Definición del tipo de formación, servicios tecnológicos y/o de innovación.",
      "Proyectos de I+D+i.",
      "Emprendimiento.",
    ],
  },
};

