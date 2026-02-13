import { Prompt } from '@/types';

export const PROMPTS_BATCH_UNNUMBERED: Prompt[] = [
    // FAMILIA 1: ESTRATEGIA DE NEGOCIO
    {
        id: "imported-u-001",
        title: "Blue Ocean Strategy",
        description: "Estrategia del Océano Azul",
        content: `Actúa como un estratega de innovación senior. Analiza el mercado de [industria] y utiliza el marco de la 'Estrategia del Océano Azul' para identificar 3 espacios de mercado no disputados donde la competencia sea irrelevante. Define la curva de valor actual y propón una nueva curva que elimine, reduzca, aumente y cree factores clave.`,
        system: "FRAMEWORK", category: "STRATEGY", tags: ["FRAMEWORK", "STRATEGY", "Blue Ocean"], variables: {}, isFavorite: false, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString(), version: 1
    },
    {
        id: "imported-u-002",
        title: "The Flywheel Effect",
        description: "Efecto Flywheel (Amazon)",
        content: `Diseña un 'Efecto Flywheel' (como el de Amazon) para [empresa/nicho]. Identifica los ciclos virtuosos donde cada iniciativa alimenta a la siguiente para acelerar el crecimiento sin aumentar el esfuerzo proporcionalmente. Dibuja el diagrama del ciclo paso a paso.`,
        system: "FRAMEWORK", category: "STRATEGY", tags: ["FRAMEWORK", "STRATEGY", "Flywheel"], variables: {}, isFavorite: false, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString(), version: 1
    },
    {
        id: "imported-u-003",
        title: "Lean Canvas",
        description: "Modelo Lean Canvas",
        content: `Actúa como fundador de una startup unicornio. Desarrolla un 'Lean Canvas' de una sola página para una idea de negocio basada en [idea]. Céntrate obsesivamente en la 'Ventaja Injusta' y los 'Problemas Principales' del segmento de clientes.`,
        system: "FRAMEWORK", category: "STRATEGY", tags: ["FRAMEWORK", "STRATEGY", "Lean Canvas"], variables: {}, isFavorite: false, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString(), version: 1
    },
    {
        id: "imported-u-004",
        title: "Porter’s 5 Forces",
        description: "5 Fuerzas de Porter",
        content: `Realiza un análisis profundo de las '5 Fuerzas de Porter' para entrar en el nicho de [nicho]. Evalúa el poder de negociación de proveedores, clientes, amenaza de nuevos entrantes, sustitutos y rivalidad. Puntúa cada fuerza del 1 al 10 y sugiere una estrategia defensiva.`,
        system: "FRAMEWORK", category: "STRATEGY", tags: ["FRAMEWORK", "STRATEGY", "Porter"], variables: {}, isFavorite: false, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString(), version: 1
    },
    {
        id: "imported-u-005",
        title: "The Long Tail",
        description: "La Larga Cola",
        content: `Utiliza la teoría de 'The Long Tail' (La Larga Cola) de Chris Anderson para diseñar una estrategia de inventario o contenido para [negocio] que capture el 80% del mercado nicho que los grandes competidores ignoran.`,
        system: "FRAMEWORK", category: "STRATEGY", tags: ["FRAMEWORK", "STRATEGY", "Long Tail"], variables: {}, isFavorite: false, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString(), version: 1
    },
    {
        id: "imported-u-006",
        title: "Blitzscaling",
        description: "Escalado relámpago",
        content: `Aplica el marco de 'Blitzscaling' de Reid Hoffman. Diseña un plan de crecimiento agresivo para [startup] priorizando la velocidad sobre la eficiencia en un entorno de incertidumbre. Define los riesgos de ignición y cómo mitigarlos.`,
        system: "FRAMEWORK", category: "STRATEGY", tags: ["FRAMEWORK", "STRATEGY", "Blitzscaling"], variables: {}, isFavorite: false, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString(), version: 1
    },
    {
        id: "imported-u-007",
        title: "Business Model Navigator",
        description: "Patrones de modelo de negocio",
        content: `Utiliza el patrón 'Razor and Blade' (Cebo y Anzuelo) combinado con 'Suscripción' para rediseñar el modelo de ingresos de una empresa tradicional de [sector]. Calcula el LTV (Lifetime Value) esperado.`,
        system: "FRAMEWORK", category: "STRATEGY", tags: ["FRAMEWORK", "STRATEGY", "Business Model"], variables: {}, isFavorite: false, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString(), version: 1
    },
    {
        id: "imported-u-008",
        title: "VRIO Framework",
        description: "Análisis VRIO de recursos",
        content: `Evalúa los recursos internos de [empresa] usando el marco VRIO (Valioso, Raro, Inimitable, Organizado). Identifica qué activo es su verdadera ventaja competitiva sostenible a largo plazo.`,
        system: "FRAMEWORK", category: "STRATEGY", tags: ["FRAMEWORK", "STRATEGY", "VRIO"], variables: {}, isFavorite: false, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString(), version: 1
    },
    {
        id: "imported-u-009",
        title: "Pestel Analysis",
        description: "Análisis PESTEL",
        content: `Realiza un análisis PESTEL (Político, Económico, Social, Tecnológico, Ecológico, Legal) para el lanzamiento de [producto] en el mercado [país/región] en 2025. Identifica 3 'cisnes negros' potenciales.`,
        system: "FRAMEWORK", category: "STRATEGY", tags: ["FRAMEWORK", "STRATEGY", "PESTEL"], variables: {}, isFavorite: false, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString(), version: 1
    },
    // FAMILIA 2: MARKETING
    {
        id: "imported-u-010",
        title: "StoryBrand Framework",
        description: "Marco StoryBrand (Donald Miller)",
        content: `Actúa como Donald Miller. Reescribe la 'Home Page' de [sitio web] siguiendo estrictamente el marco StoryBrand de 7 partes: El Héroe (cliente), Tiene un Problema, Conoce a un Guía (tú), Quién le da un Plan, Y le llama a la Acción, Para evitar el Fracaso, Y acabar en Éxito.`,
        system: "FRAMEWORK", category: "MARKETING", tags: ["FRAMEWORK", "MARKETING", "StoryBrand"], variables: {}, isFavorite: false, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString(), version: 1
    },
    {
        id: "imported-u-011",
        title: "Schwartz’s 5 Levels",
        description: "Niveles de Consciencia",
        content: `Crea 5 anuncios de Facebook distintos para [producto] dirigidos a los 5 niveles de consciencia de Eugene Schwartz: Inconsciente, Consciente del Problema, Consciente de la Solución, Consciente del Producto, Totalmente Consciente.`,
        system: "FRAMEWORK", category: "MARKETING", tags: ["FRAMEWORK", "MARKETING", "Awareness"], variables: {}, isFavorite: false, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString(), version: 1
    },
    {
        id: "imported-u-012",
        title: "Cialdini’s Influence",
        description: "6 Principios de Influencia",
        content: `Escribe una secuencia de 3 correos de venta aplicando los principios de Cialdini: Correo 1 (Reciprocidad + Autoridad), Correo 2 (Prueba Social + Simpatía), Correo 3 (Escasez + Consistencia).`,
        system: "FRAMEWORK", category: "MARKETING", tags: ["FRAMEWORK", "MARKETING", "Cialdini"], variables: {}, isFavorite: false, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString(), version: 1
    },
    {
        id: "imported-u-013",
        title: "PAS Framework",
        description: "Problema - Agitación - Solución",
        content: `Redacta un guion para un video de YouTube de 60 segundos usando la fórmula PAS (Problema - Agitación - Solución) de forma agresiva para vender [servicio].`,
        system: "FRAMEWORK", category: "MARKETING", tags: ["FRAMEWORK", "MARKETING", "PAS"], variables: {}, isFavorite: false, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString(), version: 1
    },
    // FAMILIA 3: PRODUCTIVIDAD
    {
        id: "imported-u-014",
        title: "OKR System",
        description: "Objectives and Key Results",
        content: `Actúa como John Doerr. Define un Objetivo (Objective) anual ambicioso para una empresa de [sector] y desglósalo en 3 Resultados Clave (Key Results) trimestrales que sean medibles y verificables.`,
        system: "FRAMEWORK", category: "PRODUCTIVITY", tags: ["FRAMEWORK", "PRODUCTIVITY", "OKR"], variables: {}, isFavorite: false, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString(), version: 1
    },
    {
        id: "imported-u-015",
        title: "Eisenhower Matrix",
        description: "Matriz de Priorización",
        content: `Tengo estas 20 tareas pendientes [lista]. Clasifícalas en la Matriz de Eisenhower (Hacer, Decidir, Delegar, Eliminar) y dame un plan de ejecución para hoy.`,
        system: "FRAMEWORK", category: "PRODUCTIVITY", tags: ["FRAMEWORK", "PRODUCTIVITY", "Eisenhower"], variables: {}, isFavorite: false, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString(), version: 1
    },
    {
        id: "imported-u-016",
        title: "Radical Candor",
        description: "Feedback Radical",
        content: `Escribe un guion para dar feedback negativo a un empleado de alto rendimiento que tiene mala actitud, utilizando el marco 'Radical Candor' (Desafiar directamente + Importar personalmente).`,
        system: "FRAMEWORK", category: "PRODUCTIVITY", tags: ["FRAMEWORK", "PRODUCTIVITY", "Feedback"], variables: {}, isFavorite: false, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString(), version: 1
    },
    {
        id: "imported-u-017",
        title: "Getting Things Done (GTD)",
        description: "Sistema GTD",
        content: `Ayúdame a procesar mi 'Bandeja de Entrada Mental' para el proyecto [nombre]. Estructura todos los pasos siguientes en: Acciones Inmediatas, Proyectos, En Espera y Algún día/Quizás.`,
        system: "FRAMEWORK", category: "PRODUCTIVITY", tags: ["FRAMEWORK", "PRODUCTIVITY", "GTD"], variables: {}, isFavorite: false, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString(), version: 1
    },
    {
        id: "imported-u-018",
        title: "Pomodoro Technique",
        description: "Técnica Pomodoro Avanzada",
        content: `Diseña un bloque de trabajo de 4 horas usando una variación de la Técnica Pomodoro para flujo profundo (Deep Work): Ciclos de 50/10 min, con tareas específicas de baja y alta carga cognitiva.`,
        system: "FRAMEWORK", category: "PRODUCTIVITY", tags: ["FRAMEWORK", "PRODUCTIVITY", "Pomodoro"], variables: {}, isFavorite: false, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString(), version: 1
    },
    // FAMILIA 4: INNOVACIÓN
    {
        id: "imported-u-019",
        title: "Design Thinking - Empathize",
        description: "Fase de Empatizar",
        content: `Crea una guía de entrevista para la fase de 'Empatizar' del Design Thinking. El objetivo es descubrir las necesidades latentes de los usuarios de [producto] que ellos mismos no saben expresar.`,
        system: "FRAMEWORK", category: "INNOVATION", tags: ["FRAMEWORK", "INNOVATION", "Design Thinking"], variables: {}, isFavorite: false, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString(), version: 1
    },
    {
        id: "imported-u-020",
        title: "SCAMPER",
        description: "Técnica de Ideación",
        content: `Aplica la técnica SCAMPER (Sustituir, Combinar, Adaptar, Modificar, Poner en otro uso, Eliminar, Reorganizar) para innovar sobre el diseño de una [silla/objeto común]. Dame 7 ideas disruptivas.`,
        system: "FRAMEWORK", category: "INNOVATION", tags: ["FRAMEWORK", "INNOVATION", "SCAMPER"], variables: {}, isFavorite: false, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString(), version: 1
    },
    {
        id: "imported-u-021",
        title: "TRIZ - Contradiction Matrix",
        description: "Resolución de Problemas Inventivos",
        content: `Utiliza el método TRIZ (Teoría de Resolución de Problemas Inventivos). Identifica la contradicción técnica en [problema] (ej: quiero que sea resistente pero ligero) y sugiere principios inventivos para resolverla.`,
        system: "FRAMEWORK", category: "INNOVATION", tags: ["FRAMEWORK", "INNOVATION", "TRIZ"], variables: {}, isFavorite: false, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString(), version: 1
    },
    {
        id: "imported-u-022",
        title: "MVP - Lean Startup",
        description: "Definición de MVP",
        content: `Define el MVP (Producto Mínimo Viable) absoluto para una app tipo Uber para paseadores de perros. ¿Cuál es la única funcionalidad crítica que debe funcionar perfecta para validar la hipótesis?`,
        system: "FRAMEWORK", category: "INNOVATION", tags: ["FRAMEWORK", "INNOVATION", "MVP", "Lean"], variables: {}, isFavorite: false, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString(), version: 1
    },
    // FAMILIA 5: MENTALIDAD
    {
        id: "imported-u-023",
        title: "Feynman Technique",
        description: "Aprender enseñando",
        content: `Actúa como Richard Feynman. Explícame el concepto de [concepto complejo, ej: Blockchain, Mecánica Cuántica] en términos tan simples que un niño de 12 años pueda entenderlo y explicárselo a otro.`,
        system: "FRAMEWORK", category: "MINDSET", tags: ["FRAMEWORK", "MINDSET", "Learning"], variables: {}, isFavorite: false, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString(), version: 1
    },
    {
        id: "imported-u-024",
        title: "First Principles - Aprendizaje",
        description: "Desconstrucción de aprendizaje",
        content: `Quiero aprender [habilidad, ej: hablar japonés] en 3 meses. Desconstruye la habilidad en sus componentes fundamentales (vocabulario núcleo, gramática esencial, fonética) y crea un plan de aprendizaje 'Pareto'.`,
        system: "FRAMEWORK", category: "MINDSET", tags: ["FRAMEWORK", "MINDSET", "Learning", "First Principles"], variables: {}, isFavorite: false, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString(), version: 1
    },
    {
        id: "imported-u-025",
        title: "Stoicism - Dichotomy of Control",
        description: "Dicotomía del Control",
        content: `Estoy estresado por [situación laboral]. Aplica la 'Dicotomía del Control' de los estoicos. Hazme una lista de qué está bajo mi control total, qué está bajo mi control parcial y qué está fuera de mi control. Dime cómo actuar solo en la primera columna.`,
        system: "FRAMEWORK", category: "MINDSET", tags: ["FRAMEWORK", "MINDSET", "Stoicism"], variables: {}, isFavorite: false, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString(), version: 1
    },
    {
        id: "imported-u-026",
        title: "Growth Mindset",
        description: "Mentalidad de Crecimiento",
        content: `Reescribe estos 5 pensamientos limitantes de un emprendedor ('No soy bueno en ventas', 'Es demasiado tarde') transformándolos en afirmaciones de 'Mentalidad de Crecimiento' (Carol Dweck).`,
        system: "FRAMEWORK", category: "MINDSET", tags: ["FRAMEWORK", "MINDSET", "Psychology"], variables: {}, isFavorite: false, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString(), version: 1
    },
    {
        id: "imported-u-027",
        title: "Cognitive Biases",
        description: "Sesgo de Confirmación",
        content: `Actúa como mi 'Abogado del Diablo'. Tengo la teoría de que [teoría]. Ataca mi idea buscando evidencias que la refuten para evitar el 'Sesgo de Confirmación'.`,
        system: "FRAMEWORK", category: "MINDSET", tags: ["FRAMEWORK", "MINDSET", "Biases"], variables: {}, isFavorite: false, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString(), version: 1
    }
];
