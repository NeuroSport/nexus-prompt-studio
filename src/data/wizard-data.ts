import { PromptSystem } from "@/types";

// --- 1. RECOMMENDER ENGINE ---
export interface RecommendationScenario {
    id: string;
    label: string;
    description: string;
    recommendedSystem: PromptSystem;
    reason: string;
}

export const RECOMMENDATION_SCENARIOS: RecommendationScenario[] = [
    {
        id: "quick-task",
        label: "Tarea Rápida / Operativa",
        description: "Necesito redactar un email, resumir un texto o una traducción rápida.",
        recommendedSystem: "ROCKET",
        reason: "ROCKET es ágil y se enfoca en la velocidad y la claridad de la tarea inmediata."
    },
    {
        id: "business-strategy",
        label: "Estrategia de Negocios / Formal",
        description: "Voy a presentar un plan, escribir una carta de ventas o comunicar algo importante.",
        recommendedSystem: "CO-STAR",
        reason: "CO-STAR cubre todos los ángulos cruciales (Contexto, Audiencia, Tono) para asegurar profesionalismo."
    },
    {
        id: "image-generation",
        label: "Generar una Imagen (Midjourney/DALL-E)",
        description: "Quiero crear un asset visual, logo, foto o ilustración.",
        recommendedSystem: "7-PILLARS",
        reason: "7-PILLARS está diseñado específicamente para deconstruir escenas visuales."
    },
    {
        id: "complex-problem",
        label: "Resolución de Problemas Complejos",
        description: "Necesito innovar, analizar datos difíciles o pensar 'fuera de la caja'.",
        recommendedSystem: "FRAMEWORK",
        reason: "Los Marcos de Trabajo (Frameworks) aplican metodologías probadas de expertos para estructurar el pensamiento."
    },
    {
        id: "refine-prompt",
        label: "Mejorar un Prompt existente",
        description: "Ya tengo un prompt pero el resultado es mediocre o confuso.",
        recommendedSystem: "CLEAR",
        reason: "CLEAR es un proceso de auditoría y limpieza para pulir instrucciones."
    }
];

// --- 2. MAGIC TEMPLATES (Magic Fill) ---
export const MAGIC_TEMPLATES: Record<PromptSystem, Record<string, Record<string, string>>> = {
    ROCKET: {
        "Marketing": {
            role: "Senior Copywriter",
            objective: "Escribir 5 asuntos de email para Black Friday con alta tasa de apertura.",
            context: "Tienda de ropa deportiva. Audiencia joven (18-35).",
            constraints: "Máximo 50 caracteres. Tono urgente pero no spammy. Usar emojis.",
            expectations: "Lista numerada con explicación breve de por qué funciona cada uno.",
            tone: "Enérgico y persuasivo",
        },
        "Coding": {
            role: "Senior React Engineer",
            objective: "Refactorizar este componente para usar Hooks y reducir re-renders.",
            context: "Legacy code de una app dashboard. El componente actual usa Clases.",
            constraints: "Mantener la misma funcionalidad. Usar TypeScript. Comentar los cambios complejos.",
            expectations: "Código limpio y explicación de las mejoras de performance.",
            tone: "Técnico y conciso",
        }
    },
    "CO-STAR": {
        "Business": {
            context: "Nuestra empresa de SaaS B2B ha sufrido una caída del servicio de 4 horas.",
            objective: "Redactar un comunicado de disculpa a los clientes Enterprise.",
            style: "Profesional, transparente y empático.",
            tone: "Serio y responsable. Asumir la culpa sin sonar débil.",
            audience: "CTOs y Gerentes de IT de grandes corporaciones.",
            response: "Email formal. Estructura: Lo que pasó, Por qué pasó, Cómo lo arreglamos, Pasos futuros.",
        }
    },
    "7-PILLARS": {
        "Photography": {
            subject: "Retrato de una anciana con arrugas profundas y ojos brillantes",
            environment: "Mercado nocturno de Tokio, luces de neón desenfocadas",
            medium: "Fotografía analógica, Kodak Portra 400",
            composition: "Primer plano extremo (Macro), profundidad de campo baja",
            lighting: "Luz lateral cian y magenta (Cyberpunk style)",
            tech_specs: "85mm lens, f/1.8, bokeh cremoso",
            mood: "Nostálgico, sereno, futurista",
        }
    },
    CLEAR: {},
    FREEFORM: {},
    FRAMEWORK: {
        "Business Strategy": {
            frameworkId: "blue-ocean",
            role: "Estratega de Negocios Senior",
            objective: "Encontrar un nicho de mercado para una nueva marca de café premium.",
            context: "El mercado del café está saturado (Starbucks, Nespresso). Somos una startup pequeña.",
            constraints: "Enfoque en sostenibilidad y tecnología. Sin presupuesto para locales físicos.",
        },
        "Marketing Campaign": {
            frameworkId: "storybrand",
            role: "Director de Marketing",
            objective: "Diseñar la narrativa para la landing page de nuestro software de gestión de tareas.",
            context: "Nuestros usuarios se sienten abrumados por herramientas complejas (Jira, Asana).",
            constraints: "Tono empático. Enfocarse en la claridad mental del usuario.",
        },
        "Software Design": {
            frameworkId: "clean-arch",
            role: "Arquitecto de Software",
            objective: "Diseñar la estructura de carpetas para una API REST en Node.js/TypeScript.",
            context: "El proyecto debe escalar a microservicios en el futuro. Usamos TypeORM y Express.",
            constraints: "Seguir estrictamente la separación de capas (Domain, Use Cases, Infra).",
        },
        "Productivity": {
            frameworkId: "pomodoro",
            role: "Coach de Productividad",
            objective: "Planificar mi sesión de estudio de 4 horas para un examen de historia.",
            context: "Tengo tendencia a distraerme con el móvil cada 10 minutos.",
            constraints: "Incluir descansos activos. Dividir el temario en bloques manejables.",
        },
        "Startup Validation": {
            frameworkId: "lean-startup",
            role: "Product Manager",
            objective: "Validar si la gente pagaría por una app de paseadores de perros on-demand.",
            context: "Tenemos una landing page básica y 50 emails captados.",
            constraints: "Diseñar el experimento más barato posible (MVP de conserje).",
        },
        "MCP Agent Construction": {
            frameworkId: "mcp-skills",
            role: "AI Systems Architect",
            objective: "Diseñar un Agente de Soporte Técnico que pueda reiniciar servidores.",
            context: "Infraestructura en AWS. Necesitamos seguridad estricta.",
            constraints: "Definir herramientas (Skills) para 'CheckStatus', 'RestartServer' y 'FetchLogs'.",
        },
        "Crisis Management (OODA)": {
            frameworkId: "ooda-loop",
            role: "Crisis Manager",
            objective: "Responder a una caída masiva de la base de datos en Black Friday.",
            context: "El tráfico es 10x lo normal. Los logs muestran timeouts.",
            constraints: "Priorizar la recuperación del servicio sobre el análisis post-mortem ahora mismo.",
        },
        "Quarterly Goals (OKR)": {
            frameworkId: "okr",
            role: "CEO de Startup SaaS",
            objective: "Definir los objetivos del Q3 para el equipo de Producto.",
            context: "Queremos lanzar la versión móvil y aumentar la retención.",
            constraints: "Máximo 3 Key Results por Objetivo. Deben ser medibles.",
        },
        "Knowledge System (Zettelkasten)": {
            frameworkId: "zettelkasten",
            role: "Investigador Académico",
            objective: "Organizar mis notas sobre 'Impacto de la IA en la Educación'.",
            context: "Tengo 50 papers y artículos leídos pero desconectados.",
            constraints: "Crear enlaces bidireccionales y notas atómicas.",
        },
        "Growth Hacking (AARRR)": {
            frameworkId: "aarrr",
            role: "Growth Hacker",
            objective: "Optimizar el embudo de conversión de nuestra Newsletter.",
            context: "Mucha gente visita (Adquisición) pero pocos se suscriben (Activación).",
            constraints: "Proponer 3 experimentos para mejorar el ratio de Activación.",
        },
        "Complexity Decision (Cynefin)": {
            frameworkId: "cynefin",
            role: "Consultor de Gestión",
            objective: "Determinar cómo abordar la transición al trabajo remoto permanente.",
            context: "Hay resistencia cultural y problemas técnicos no previstos.",
            constraints: "Clasificar los sub-problemas en los 4 dominios.",
        },
        "Root Cause Analysis (5 Whys)": {
            frameworkId: "5-whys",
            role: "Ingeniero de Calidad",
            objective: "Entender por qué se coló un bug crítico en producción.",
            context: "El test automatizado pasó, pero el usuario final reportó error.",
            constraints: "No culpar a personas, buscar fallos en el proceso.",
        },
        "Prioritization (MoSCoW)": {
            frameworkId: "moscow",
            role: "Product Owner",
            objective: "Priorizar el backlog para el lanzamiento del MVP en 2 semanas.",
            context: "Tenemos 50 historias de usuario y solo 2 desarrolladores.",
            constraints: "Ser despiadado con lo que NO es vital (Won't have).",
        },
        "Design Process (Double Diamond)": {
            frameworkId: "double-diamond",
            role: "Service Designer",
            objective: "Mejorar la experiencia de espera en la sala de urgencias.",
            context: "Los pacientes se sienten ansiosos y desinformados.",
            constraints: "Explorar muchas opciones antes de decidir una solución (App, Pantallas, etc.).",
        },
        "Continuous Improvement (Kaizen)": {
            frameworkId: "kaizen",
            role: "Process Engineer",
            objective: "Reducir el tiempo de onboarding de nuevos empleados.",
            context: "Actualmente tarda 5 días en tener acceso a todo. Meta: 2 días.",
            constraints: "Buscar pequeñas fricciones acumulativas (email, permisos, hardware).",
        },
        // --- ARTIFACTS TEMPLATES ---
        "Architecture Decision (ADR)": {
            frameworkId: "adr",
            role: "Tech Lead",
            objective: "Decidir entre usar REST o GraphQL para la nueva API pública.",
            context: "El equipo conoce REST, pero los clientes piden flexibilidad.",
            constraints: "Priorizar la facilidad de adopción por terceros y el control de tráfico.",
        },
        "Product Reqs (PRD)": {
            frameworkId: "prd",
            role: "Product Manager",
            objective: "Definir los requisitos para el 'Modo Oscuro' en la app móvil.",
            context: "Los usuarios se quejan de fatiga visual por la noche.",
            constraints: "Debe respetar las guías nativas de iOS y Android. Lanzamiento en Q4.",
        },
        "Incident Report (Post-Mortem)": {
            frameworkId: "post-mortem",
            role: "SRE (Site Reliability Engineer)",
            objective: "Analizar la caída del checkout durante el Cyber Monday.",
            context: "Perdimos 20% de ventas en 1 hora. La DB se saturó de conexiones.",
            constraints: "Identificar la causa raíz sin culpar a nadie. Proponer fixes automáticos.",
        },
        "Investor Pitch (Deck)": {
            frameworkId: "pitch-deck",
            role: "Startup Founder",
            objective: "Levantar una ronda Seed de $2M para nuestra SaaS de logística.",
            context: "Tenemos tracción ($10k MRR) pero necesitamos escalar ventas.",
            constraints: "Enfocarse en la oportunidad de mercado gigantesca y el equipo experto.",
        },
        "Standard Procedure (SOP)": {
            frameworkId: "sop",
            role: "Operations Manager",
            objective: "Crear el manual de cierre de caja para los gerentes de tienda.",
            context: "Hay cuadres de caja incorrectos el 30% de las veces.",
            constraints: "Paso a paso a prueba de fallos. Incluir fotos (descritas).",
        },
        "Marketing Brief": {
            frameworkId: "creative-brief",
            role: "Marketing Director",
            objective: "Lanzar campaña de verano para nuestra marca de helados veganos.",
            context: "Queremos atraer a público no-vegano que busca salud.",
            constraints: "Tono divertido, fresco y cero 'predicador'.",
        },
        "System Design (SDD)": {
            frameworkId: "sdd",
            role: "Principal Architect",
            objective: "Diseñar el sistema de notificaciones en tiempo real.",
            context: "Millones de usuarios concurrentes. Websockets + Push.",
            constraints: "Alta disponibilidad (99.99%) y baja latencia (<500ms).",
        },
        "B2B Proposal (RFP)": {
            frameworkId: "rfp",
            role: "Sales Engineer",
            objective: "Responder a la licitación del Banco Nacional para su nuevo CRM.",
            context: "Competimos contra Salesforce y Microsoft. Somos más ágiles.",
            constraints: "Destacar la seguridad bancaria y el soporte local 24/7.",
        },
        "Customer Journey": {
            frameworkId: "journey-map",
            role: "UX Researcher",
            objective: "Mapear la experiencia de solicitar un préstamo hipotecario digital.",
            context: "Los usuarios abandonan masivamente al subir documentos.",
            constraints: "Identificar emociones de ansiedad y frustración en cada paso.",
        },
        "Executive Summary": {
            frameworkId: "exec-summary",
            role: "Consultor Estratégico",
            objective: "Resumir el informe de expansión a Latinoamérica para el Board.",
            context: "El informe tiene 100 páginas. Brasil y México son prioridad.",
            constraints: "Una sola página. Destacar el ROI y los riesgos regulatorios.",
        }
    }
};

// --- 3. AUDIT RULES ---
export interface AuditIssue {
    fieldId: string;
    severity: "warning" | "error" | "info";
    message: string;
}

export const AUDIT_RULES = {
    checkRocket: (values: Record<string, string>): AuditIssue[] => {
        const issues: AuditIssue[] = [];
        if (!values.role || values.role.length < 5) {
            issues.push({ fieldId: "role", severity: "warning", message: "Definir un ROL experto mejora drásticamente la calidad." });
        }
        if (!values.objective) {
            issues.push({ fieldId: "objective", severity: "error", message: "El OBJETIVO es obligatorio." });
        }
        if (values.objective && values.objective.length < 10) {
            issues.push({ fieldId: "objective", severity: "warning", message: "Tu objetivo es muy breve. Sé más específico." });
        }
        return issues;
    },
    // Generic fallback
    checkGeneric: (values: Record<string, string>): AuditIssue[] => {
        const issues: AuditIssue[] = [];
        const keys = Object.keys(values);

        // If no keys present (e.g. fresh framework), it's empty
        if (keys.length === 0) {
            return [{ fieldId: "global", severity: "error", message: "El prompt está vacío. Rellena los campos para comenzar." }];
        }

        // Check for empty fields
        keys.forEach((key) => {
            const val = values[key];
            if (!val || val.trim().length === 0) {
                if (key === 'connectedSkills' || key === 'frameworkId') return; // Skip internal fields
                issues.push({ fieldId: key, severity: "warning", message: `El campo '${key}' está vacío.` });
            }
        });

        // Check for total length
        const totalLength = keys.reduce((acc, k) => acc + (values[k]?.length || 0), 0);
        if (totalLength < 50 && keys.length > 0) {
            issues.push({ fieldId: "global", severity: "info", message: "El prompt es muy breve. Añade más detalles para mejores resultados." });
        }

        return issues;
    }
};
