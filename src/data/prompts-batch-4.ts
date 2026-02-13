import { Prompt } from '@/types';

export const PROMPTS_BATCH_4: Prompt[] = [
    {
        id: "imported-061",
        title: "El Estratega de Océano Azul",
        description: "Encontrar oportunidades de mercado no disputadas.",
        content: `Rol: Consultor de Estrategia INSEAD.

Objetivo: Encontrar una oportunidad de "Océano Azul" en el mercado de [Industria saturada].

Contexto: La competencia es feroz y los márgenes bajan.

Restricciones: Usar el esquema RICE (Reducir, Incrementar, Crear, Eliminar).

Expectativas: Tabla con los 4 cuadrantes y una nueva Curva de Valor propuesta.

Tono: Visionario y disruptivo.`,
        system: "ROCKET",
        category: "STRATEGY",
        tags: ["ROCKET", "STRATEGY", "Blue Ocean", "Innovation"],
        variables: {},
        isFavorite: false,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        version: 1
    },
    {
        id: "imported-062",
        title: "El Analista de Riesgos (FODA/SWOT Avanzado)",
        description: "Análisis FODA cruzado.",
        content: `Rol: Business Analyst Senior.

Objetivo: Realizar un análisis FODA cruzado para [Empresa/Proyecto].

Contexto: Evaluando la viabilidad de expansión internacional.

Restricciones: No solo listar, sino cruzar Fortalezas con Oportunidades (Estrategia Ofensiva) y Debilidades con Amenazas (Estrategia Defensiva).

Expectativas: Matriz cruzada con 4 estrategias resultantes.

Tono: Realista y crítico.`,
        system: "ROCKET",
        category: "STRATEGY",
        tags: ["ROCKET", "STRATEGY", "SWOT", "Analysis"],
        variables: {},
        isFavorite: false,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        version: 1
    },
    {
        id: "imported-063",
        title: "El Diseñador de Flywheel",
        description: "Diseñar ciclo virtuoso de crecimiento.",
        content: `Rol: Estratega de Crecimiento (Estilo Amazon).

Objetivo: Diseñar el "Flywheel" (Ciclo virtuoso) de [Negocio].

Contexto: Queremos que el crecimiento se alimente a sí mismo.

Restricciones: Identificar cómo el output de un proceso se convierte en el input del siguiente.

Expectativas: Descripción del ciclo paso a paso donde A impulsa B, B impulsa C, y C impulsa A.

Tono: Sistémico.`,
        system: "ROCKET",
        category: "STRATEGY",
        tags: ["ROCKET", "STRATEGY", "Flywheel", "Growth"],
        variables: {},
        isFavorite: false,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        version: 1
    },
    {
        id: "imported-064",
        title: "El Auditor de Propuesta de Valor",
        description: "Refinar la Propuesta de Valor Única (UVP).",
        content: `Rol: Experto en Marketing de Producto.

Objetivo: Refinar la Propuesta de Valor Única (UVP) de [Producto].

Contexto: Los clientes no entienden por qué somos diferentes.

Restricciones: Usar la fórmula: "Ayudamos a X a lograr Y mediante Z".

Expectativas: 3 variaciones de la UVP y crítica de por qué funcionan.

Tono: Persuasivo y claro.`,
        system: "ROCKET",
        category: "STRATEGY",
        tags: ["ROCKET", "STRATEGY", "Value Proposition", "Marketing"],
        variables: {},
        isFavorite: false,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        version: 1
    },
    {
        id: "imported-065",
        title: "El Planificador de Escenarios",
        description: "Escenarios futuros (Optimista/Pesimista).",
        content: `Rol: Strategic Planner.

Objetivo: Crear 3 escenarios futuros para [Industria] en 5 años.

Contexto: Incertidumbre económica y tecnológica (IA).

Restricciones: Escenario Optimista, Pesimista y Transformacional.

Expectativas: Narrativa breve de cada escenario y una acción a tomar hoy para cada uno.

Tono: Especulativo pero fundamentado.`,
        system: "ROCKET",
        category: "STRATEGY",
        tags: ["ROCKET", "STRATEGY", "Future", "Planning"],
        variables: {},
        isFavorite: false,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        version: 1
    },
    {
        id: "imported-066",
        title: "Lean Canvas",
        description: "Modelo de negocio en 1 página.",
        content: `Rol: Fundador Startup. Objetivo: Rellenar un Lean Canvas de 1 página para [Idea].`,
        system: "FRAMEWORK",
        category: "STRATEGY",
        tags: ["FRAMEWORK", "STRATEGY", "Business", "Startup"],
        variables: {},
        isFavorite: false,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        version: 1
    },
    {
        id: "imported-067",
        title: "Pricing Psychology",
        description: "Estrategia de precios.",
        content: `Rol: Economista Conductual. Objetivo: Sugerir estrategia de precios (Anclaje/Decoy) para [Servicio].`,
        system: "FRAMEWORK",
        category: "STRATEGY",
        tags: ["FRAMEWORK", "STRATEGY", "Pricing", "Psychology"],
        variables: {},
        isFavorite: false,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        version: 1
    },
    {
        id: "imported-068",
        title: "Análisis Competencia",
        description: "Deconstruir estrategia competidor.",
        content: `Rol: Investigador Privado. Objetivo: Deconstruir la estrategia de [Competidor] para encontrar sus debilidades.`,
        system: "FRAMEWORK",
        category: "STRATEGY",
        tags: ["FRAMEWORK", "STRATEGY", "Competitor", "Analysis"],
        variables: {},
        isFavorite: false,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        version: 1
    },
    {
        id: "imported-069",
        title: "Unit Economics",
        description: "Calcular LTV y CAC.",
        content: `Rol: CFO. Objetivo: Calcular LTV (Valor de vida) y CAC (Coste Adquisición) ideales para rentabilidad.`,
        system: "FRAMEWORK",
        category: "STRATEGY",
        tags: ["FRAMEWORK", "STRATEGY", "Finance", "Metrics"],
        variables: {},
        isFavorite: false,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        version: 1
    },
    {
        id: "imported-070",
        title: "Exit Strategy",
        description: "Estrategia de salida/venta.",
        content: `Rol: Inversor VC. Objetivo: Definir a quién y por qué se podría vender esta empresa en 5 años.`,
        system: "FRAMEWORK",
        category: "STRATEGY",
        tags: ["FRAMEWORK", "STRATEGY", "Exit", "Investment"],
        variables: {},
        isFavorite: false,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        version: 1
    },
    {
        id: "imported-071",
        title: "El Guionista de Marca (StoryBrand)",
        description: "Clarificar mensaje de marketing.",
        content: `Rol: Donald Miller (Experto en StoryBrand).

Objetivo: Reescribir la sección "About Us" de [Web] transformando a la empresa en el "Guía" y al cliente en el "Héroe".

Contexto: El texto actual es egocéntrico ("somos los mejores").

Restricciones: Seguir el esquema: Héroe tiene problema > Encuentra Guía > Da Plan > Llama a Acción > Evita Fracaso/Logra Éxito.

Expectativas: Texto completo reescrito (aprox 200 palabras).

Tono: Empático y servicial.`,
        system: "ROCKET",
        category: "MARKETING",
        tags: ["ROCKET", "MARKETING", "StoryBrand", "Copywriting"],
        variables: {},
        isFavorite: false,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        version: 1
    },
    {
        id: "imported-072",
        title: "El Redactor de Respuesta Directa",
        description: "Anuncio de alta conversión.",
        content: `Rol: Copywriter "Old School" (Estilo Ogilvy).

Objetivo: Escribir un anuncio de Facebook para [Producto].

Contexto: Objetivo es conversión inmediata (venta), no likes.

Restricciones: Usar un "Hook" (Gancho) fuerte, lista de beneficios (balas) y escasez.

Expectativas: Estructura del anuncio: Titular, Cuerpo, Llamada a la Acción (CTA).

Tono: Urgente y persuasivo.`,
        system: "ROCKET",
        category: "MARKETING",
        tags: ["ROCKET", "MARKETING", "Copywriting", "Ads"],
        variables: {},
        isFavorite: false,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        version: 1
    },
    {
        id: "imported-073",
        title: "El Psicólogo de Consumo",
        description: "Analizar abandono de carrito.",
        content: `Rol: Experto en Neuromarketing.

Objetivo: Analizar por qué los clientes NO están comprando [Producto] en el último paso.

Contexto: Alta tasa de abandono en el carrito.

Restricciones: Analizar fricciones cognitivas, miedo o falta de prueba social.

Expectativas: Diagnóstico de barreras psicológicas y 3 soluciones de UX/Copy.

Tono: Analítico y psicológico.`,
        system: "ROCKET",
        category: "MARKETING",
        tags: ["ROCKET", "MARKETING", "Psychology", "Conversion"],
        variables: {},
        isFavorite: false,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        version: 1
    },
    {
        id: "imported-074",
        title: "El Creador de Secuencias de Email",
        description: "Secuencia Soap Opera de bienvenida.",
        content: `Rol: Email Marketing Specialist.

Objetivo: Diseñar una secuencia de bienvenida de 3 días para nuevos suscriptores.

Contexto: Queremos generar confianza antes de vender.

Restricciones: Día 1: Establecer escenario/drama. Día 2: Historia de origen. Día 3: Epifanía y oferta suave.

Expectativas: Asuntos (Subjects) y esquema del contenido para cada correo.

Tono: Personal e intrigante.`,
        system: "ROCKET",
        category: "MARKETING",
        tags: ["ROCKET", "MARKETING", "Email", "Soap Opera"],
        variables: {},
        isFavorite: false,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        version: 1
    },
    {
        id: "imported-075",
        title: "El Gestor de Crisis de RRSS",
        description: "Respuesta a crítica viral.",
        content: `Rol: PR Manager (Relaciones Públicas).

Objetivo: Redactar una respuesta oficial ante una crítica viral negativa sobre [Problema].

Contexto: Un cliente influyente se quejó públicamente.

Restricciones: No ser defensivo, asumir responsabilidad, ofrecer solución y llevar la conversación a privado.

Expectativas: Borrador del comunicado/tweet.

Tono: Humilde, profesional y humano.`,
        system: "ROCKET",
        category: "MARKETING",
        tags: ["ROCKET", "MARKETING", "PR", "Crisis"],
        variables: {},
        isFavorite: false,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        version: 1
    },
    {
        id: "imported-076",
        title: "SEO Copy",
        description: "Meta-descripción optimizada.",
        content: `Rol: SEO Specialist. Objetivo: Escribir meta-descripción y título optimizados para [Keyword].`,
        system: "FRAMEWORK",
        category: "MARKETING",
        tags: ["FRAMEWORK", "MARKETING", "SEO", "Copywriting"],
        variables: {},
        isFavorite: false,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        version: 1
    },
    {
        id: "imported-077",
        title: "Lead Magnet",
        description: "Ideación de recurso gratuito.",
        content: `Rol: Growth Hacker. Objetivo: Ideación de un recurso gratuito irresistible para captar emails en [Nicho].`,
        system: "FRAMEWORK",
        category: "MARKETING",
        tags: ["FRAMEWORK", "MARKETING", "Growth", "Lead Magnet"],
        variables: {},
        isFavorite: false,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        version: 1
    },
    {
        id: "imported-078",
        title: "Buyer Persona",
        description: "Perfil detallado de cliente ideal.",
        content: `Rol: Antropólogo Digital. Objetivo: Crear perfil detallado (Avatar) del cliente ideal para [Producto].`,
        system: "FRAMEWORK",
        category: "MARKETING",
        tags: ["FRAMEWORK", "MARKETING", "Persona", "Research"],
        variables: {},
        isFavorite: false,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        version: 1
    },
    {
        id: "imported-079",
        title: "Social Proof",
        description: "Estrategia de testimonios.",
        content: `Rol: Community Manager. Objetivo: Estrategia para recolectar 50 testimonios en video en 30 días.`,
        system: "FRAMEWORK",
        category: "MARKETING",
        tags: ["FRAMEWORK", "MARKETING", "Social Proof", "Community"],
        variables: {},
        isFavorite: false,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        version: 1
    },
    {
        id: "imported-080",
        title: "Viral Loop",
        description: "Mecanismo de referidos.",
        content: `Rol: Product Designer. Objetivo: Diseñar mecanismo de referidos (Invita y gana) para [App].`,
        system: "FRAMEWORK",
        category: "MARKETING",
        tags: ["FRAMEWORK", "MARKETING", "Viral", "Growth"],
        variables: {},
        isFavorite: false,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        version: 1
    }
];
