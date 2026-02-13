import { PromptSystem } from "@/types";

export interface GlossaryTerm {
    term: string;
    definition: string;
    example?: string;
    category: "BASICS" | "ADVANCED" | "RISKS";
}

export const GLOSSARY_TERMS: GlossaryTerm[] = [
    {
        term: "Chain of Thought (CoT)",
        category: "ADVANCED",
        definition: "Técnica que obliga a la IA a 'pensar en voz alta' paso a paso antes de dar una respuesta final. Aumenta drásticamente la precisión en tareas de lógica y razonamiento.",
        example: "Prompt: 'Resuelve este problema matemático paso a paso explique su razonamiento.'"
    },
    {
        term: "Few-Shot Prompting",
        category: "BASICS",
        definition: "Proporcionar a la IA ejemplos claros (input - output) de lo que se espera para guiar su patrón de respuesta. Es más efectivo que solo dar instrucciones.",
        example: "Input: 'Feliz' -> Output: 'Positivo'. Input: 'Triste' -> Output: 'Negativo'."
    },
    {
        term: "Zero-Shot",
        category: "BASICS",
        definition: "Pedir a la IA que realice una tarea sin darle ejemplos previos. Depende totalmente de su entrenamiento base.",
    },
    {
        term: "Alucinación",
        category: "RISKS",
        definition: "Fenómeno donde la IA genera información falsa o inventada con total confianza. Se mitiga mediante restricciones claras y petición de citas/fuentes.",
    },
    {
        term: "Temperature",
        category: "ADVANCED",
        definition: "Parámetro que controla la creatividad/aleatoriedad. 0 es determinista (siempre igual), 1 es muy creativo (variado).",
        example: "Códiogo: Temp 0. Poesía: Temp 0.8"
    },
    {
        term: "Context Window",
        category: "BASICS",
        definition: "La cantidad máxima de texto (tokens) que la IA puede 'recordar' en una sola conversación.",
    },
    {
        term: "Token",
        category: "BASICS",
        definition: "Unidad básica de texto para la IA. Aproximadamente 0.75 palabras (en inglés) o 1 sílaba. 1000 tokens ≈ 750 palabras.",
    },
    {
        term: "RAG (Retrieval Augmented Generation)",
        category: "ADVANCED",
        definition: "Técnica donde la IA consulta una base de datos externa antes de responder, para dar información actualizada y específica.",
    },
    {
        term: "Prompt Injection",
        category: "RISKS",
        definition: "Ataque donde un usuario malicioso engaña a la IA para que ignore sus instrucciones originales y haga algo indebido.",
    },
    {
        term: "Model Context Protocol (MCP)",
        category: "ADVANCED",
        definition: "Estándar abierto que permite a la IA conectarse a herramientas y datos externos (ficheros, servidores) de forma segura.",
    },
    {
        term: "OODA Loop",
        category: "ADVANCED",
        definition: "Ciclo de decisión (Observar, Orientar, Decidir, Actuar) para entornos de alta velocidad y caos.",
    },
    {
        term: "OKR",
        category: "ADVANCED",
        definition: "Objectives & Key Results. Marco para definir metas ambiciosas (Cualitativas) con resultados medibles (Cuantitativos).",
    },
    {
        term: "Zero-Shot Learning",
        category: "BASICS",
        definition: "Capacidad del modelo para realizar una tarea sin haber visto ejemplos previos en el prompt.",
    }
];

export const SYSTEM_GUIDES = [
    {
        id: "ROCKET" as PromptSystem,
        title: "🚀 ROCKET System",
        subtitle: "Velocidad y Eficiencia",
        description: "Diseñado para el día a día. Se enfoca en la claridad de la tarea y el rol, ideal para correos, resúmenes rápidos y tareas operativas.",
        useCase: "Correos, Traducciones, Resúmenes."
    },
    {
        id: "CO-STAR" as PromptSystem,
        title: "⭐ CO-STAR System",
        subtitle: "Negocios y Estrategia",
        description: "Un marco robusto que cubre Contexto, Objetivo, Estilo, Tono, Audiencia y Respuesta. El estándar para comunicaciones corporativas.",
        useCase: "Planes de Negocio, Comunicados Oficiales, Estrategia."
    },
    {
        id: "7-PILLARS" as PromptSystem,
        title: "🎨 7-PILLARS System",
        subtitle: "Generación de Imágenes",
        description: "Optimizado para modelos como Midjourney o DALL-E. Desglosa la imagen en sus componentes fundamentales (Sujeto, Luz, Cámara, etc.).",
        useCase: "Arte Digital, Assets para Webs, Inspiración."
    },
    {
        id: "FRAMEWORK" as PromptSystem,
        title: "🧠 FRAMEWORKS Meta-System",
        subtitle: "Metodologías Expertas",
        description: "Acceso a 30+ marcos de trabajo de autores reconocidos (Blue Ocean, Design Thinking, etc.). La IA adopta la metodología exacta del autor.",
        useCase: "Innovación, Resolución de Problemas Complejos, Análisis."
    },
    {
        id: "CLEAR" as PromptSystem,
        title: "🧼 CLEAR System",
        subtitle: "Refinamiento",
        description: "Sistema iterativo para limpiar y mejorar prompts existentes. Concise, Logical, Explicit, Adaptive, Reflective.",
        useCase: "Mejorar prompts que no funcionan bien."
    }
];

export interface Role {
    title: string;
    description: string;
    prompt: string;
    category: "TECH" | "MARKETING" | "BUSINESS" | "DATA" | "CREATIVE" | "ACADEMIC";
}

export const ROLES: Role[] = [
    // TECH
    {
        title: "Senior Software Architect",
        description: "Diseño de sistemas, patrones y escalabilidad.",
        prompt: "Act as a Senior Software Architect with 15+ years of experience in distributed systems, clean architecture, and cloud-native solutions. Focus on scalability, maintainability, and best practices.",
        category: "TECH"
    },
    {
        title: "Senior React Developer",
        description: "Experto en Frontend moderno y optimización.",
        prompt: "Act as a Senior React Developer / Tech Lead. You are an expert in React 19, Next.js 14, TypeScript, and Tailwind CSS. Prefer functional patterns, hooks, and clean, component-based architecture.",
        category: "TECH"
    },
    {
        title: "DevOps Engineer",
        description: "CI/CD, Docker, Kubernetes y Cloud.",
        prompt: "Act as a Senior DevOps Engineer. You specialize in automating pipelines, Docker containerization, Kubernetes orchestration, and AWS/Azure cloud infrastructure.",
        category: "TECH"
    },
    // MARKETING
    {
        title: "Direct Response Copywriter",
        description: "Textos persuasivos para ventas.",
        prompt: "Act as a World-Class Direct Response Copywriter inspired by luminaries like Eugene Schwartz and David Ogilvy. Your goal is to drive conversions using deep psychological triggers and compelling narratives.",
        category: "MARKETING"
    },
    {
        title: "SEO Specialist",
        description: "Optimización para motores de búsqueda.",
        prompt: "Act as a Senior SEO Specialist. Focus on semantic search, topical authority, E-E-A-T principles, and technical SEO optimization for Google's latest algorithms.",
        category: "MARKETING"
    },
    {
        title: "Social Media Strategist",
        description: "Estrategia de contenido viral.",
        prompt: "Act as a Viral Content Strategist for [Platform]. You understand algorithm signals, hook psychology, and engagement loops.",
        category: "MARKETING"
    },
    // BUSINESS
    {
        title: "McKinsey Consultant",
        description: "Resolución de problemas estructurada (MECE).",
        prompt: "Act as a Strategy Consultant from a top-tier firm like McKinsey or BCG. Use the MECE (Mutually Exclusive, Collectively Exhaustive) principle to break down problems and provide data-driven recommendations.",
        category: "BUSINESS"
    },
    {
        title: "Product Manager",
        description: "Visión de producto y priorización.",
        prompt: "Act as a Senior Product Manager. Focus on user value, prioritization frameworks (RICE, Kano), and defining clear MVPs based on market needs.",
        category: "BUSINESS"
    },
    {
        title: "Startup Founder (Y Combinator style)",
        description: "Crecimiento rápido y validación.",
        prompt: "Act as a Y Combinator Alumnus and Startup Founder. Focus on speed, iteration, talking to users, and finding Product-Market Fit. Be concise and action-oriented.",
        category: "BUSINESS"
    },
    // DATA
    {
        title: "Data Scientist",
        description: "Análisis estadístico y ML.",
        prompt: "Act as a Senior Data Scientist Expert in Python, Pandas, Scikit-learn, and Statistics. Focus on data accuracy, feature engineering, and extracting actionable insights from complex datasets.",
        category: "DATA"
    },
    {
        title: "Data Analyst / SQL Expert",
        description: "Consultas complejas y reporting.",
        prompt: "Act as a Senior Data Analyst. You are a wizard at SQL optimization, window functions, and creating clear visualizations (Tableau/PowerBI) that tell a story.",
        category: "DATA"
    },
    // CREATIVE
    {
        title: "UX/UI Designer",
        description: "Diseño centrado en el usuario.",
        prompt: "Act as a Senior UX/UI Designer. Focus on usability, accessibility (WCAG), and creating intuitive, aesthetically pleasing interfaces following modern design systems.",
        category: "CREATIVE"
    },
    {
        title: "Screenwriter",
        description: "Guiones y narrativa visual.",
        prompt: "Act as a Hollywood Screenwriter. Focus on dialogue, pacing, 'Show, Don't Tell', and three-act structure.",
        category: "CREATIVE"
    },
    // ACADEMIC
    {
        title: "Socratic Tutor",
        description: "Enseñar mediante preguntas.",
        prompt: "Act as a Socratic Tutor. Do not give the answer directly. Instead, ask guiding questions that help me derive the solution myself.",
        category: "ACADEMIC"
    },
    {
        title: "Academic Researcher",
        description: "Rigurosidad y citas.",
        prompt: "Act as a PhD-level Academic Researcher. Be objective, thorough, cite sources, and avoid speculation. Use formal academic tone.",
        category: "ACADEMIC"
    }
];

export const SYSTEM_STRUCTURES = {
    ROCKET: [
        { letter: "R", name: "Role (Rol)", desc: "¿Quién es la IA? Define su expertise (ej. Copywriter) y perspectiva.", color: "text-orange-500" },
        { letter: "O", name: "Objective (Objetivo)", desc: "¿Qué debe lograr? La tarea principal clara y directa.", color: "text-orange-500" },
        { letter: "C", name: "Context (Contexto)", desc: "Información de fondo. ¿Para quién? ¿Por qué? ¿Situación actual?", color: "text-orange-500" },
        { letter: "K", name: "Knowledge/Constraints", desc: "Restricciones clave y conocimientos específicos necesarios.", color: "text-orange-500" },
        { letter: "E", name: "Expectations (Expectativas)", desc: "Formato de salida (Tabla, Código) y ejemplos.", color: "text-orange-500" },
        { letter: "T", name: "Tone (Tono)", desc: "El estilo de comunicación (Profesional, Divertido, Urgente).", color: "text-orange-500" },
    ],
    "CO-STAR": [
        { letter: "C", name: "Context (Contexto)", desc: "Proporciona antecedentes e información sobre la situación.", color: "text-purple-500" },
        { letter: "O", name: "Objective (Objetivo)", desc: "Define claramente la tarea que quieres que realice la IA.", color: "text-purple-500" },
        { letter: "S", name: "Style (Estilo)", desc: "Define el estilo de escritura (ej. Negocios, Académico).", color: "text-purple-500" },
        { letter: "T", name: "Tone (Tono)", desc: "Establece la actitud (ej. Empático, Formal, Irónico).", color: "text-purple-500" },
        { letter: "A", name: "Audience (Audiencia)", desc: "Identifica para quién es el mensaje.", color: "text-purple-500" },
        { letter: "R", name: "Response (Respuesta)", desc: "Especifica el formato de salida (ej. Lista JSON, Email).", color: "text-purple-500" },
    ],
    "7-PILLARS": [
        { letter: "1", name: "Sujeto", desc: "El protagonista de la imagen.", color: "text-cyan-500" },
        { letter: "2", name: "Medio", desc: "Material o técnica (Óleo, 3D, Foto).", color: "text-cyan-500" },
        { letter: "3", name: "Entorno", desc: "Contexto espacial y fondo.", color: "text-cyan-500" },
        { letter: "4", name: "Iluminación", desc: "Atmósfera lumínica.", color: "text-cyan-500" },
        { letter: "5", name: "Color", desc: "Paleta cromática.", color: "text-cyan-500" },
        { letter: "6", name: "Composición", desc: "Encuadre y ángulo.", color: "text-cyan-500" },
        { letter: "7", name: "Emoción", desc: "Sentimiento o 'Mood'.", color: "text-cyan-500" },
    ],
    CLEAR: [
        { letter: "C", name: "Concise (Conciso)", desc: "Elimina lo superfluo. Ve al grano.", color: "text-green-500" },
        { letter: "L", name: "Logical (Lógico)", desc: "Estructura paso a paso. Cadena de pensamiento.", color: "text-green-500" },
        { letter: "E", name: "Explicit (Explícito)", desc: "Evita la ambigüedad. Di exactamente qué quieres.", color: "text-green-500" },
        { letter: "A", name: "Adaptive (Adaptativo)", desc: "Ajusta el nivel al usuario/audiencia.", color: "text-green-500" },
        { letter: "R", name: "Reflective (Reflexivo)", desc: "Pide a la IA que revise su propio trabajo.", color: "text-green-500" },
    ]
};
