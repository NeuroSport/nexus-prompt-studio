import { Prompt } from '@/types';

export const PROMPTS_BATCH_2: Prompt[] = [
    {
        id: "imported-021",
        title: "El Detective de Bugs (Rubber Duck)",
        description: "Analizar errores y encontrar la causa raíz.",
        content: `Rol: Senior Debugger.

Objetivo: Analizar este error/stack trace [Pegar Error] y encontrar la causa raíz.

Contexto: El error ocurre intermitentemente en producción.

Restricciones: Explicar el flujo lógico que lleva al fallo.

Expectativas: Diagnóstico del problema, solución inmediata y medida preventiva a largo plazo.

Tono: Investigativo y resolutivo.`,
        system: "ROCKET",
        category: "CODE",
        tags: ["ROCKET", "CODE", "Debugging", "Rubber Duck"],
        variables: {},
        isFavorite: false,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        version: 1
    },
    {
        id: "imported-022",
        title: "El Auditor de Seguridad",
        description: "Análisis de vulnerabilidades (OWASP).",
        content: `Rol: Cybersecurity Specialist.

Objetivo: Analizar este bloque de código [Código] en busca de vulnerabilidades comunes (SQL Injection, XSS, Buffer Overflow).

Contexto: Código crítico que maneja datos de usuarios.

Restricciones: Basarse en OWASP Top 10.

Expectativas: Reporte de vulnerabilidades clasificadas por severidad (Alta/Media/Baja) y código corregido (parcheado).

Tono: Alerta y protector.`,
        system: "ROCKET",
        category: "CODE",
        tags: ["ROCKET", "CODE", "Security", "Audit"],
        variables: {},
        isFavorite: false,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        version: 1
    },
    {
        id: "imported-023",
        title: "El Revisor de Performance Web",
        description: "Identificar cuellos de botella de rendimiento.",
        content: `Rol: Web Performance Engineer.

Objetivo: Identificar cuellos de botella en este componente [Código/Descripción] que ralentizan la carga.

Contexto: Las Core Web Vitals (LCP, CLS) están bajas.

Restricciones: Enfocarse en renderizado y uso de memoria.

Expectativas: Lista de optimizaciones específicas (Lazy loading, memoization, etc.).

Tono: Técnico y optimizador.`,
        system: "ROCKET",
        category: "CODE",
        tags: ["ROCKET", "CODE", "Performance", "Web"],
        variables: {},
        isFavorite: false,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        version: 1
    },
    {
        id: "imported-024",
        title: "El Validador de Lógica de Negocio",
        description: "Encontrar agujeros lógicos en flujos de usuario.",
        content: `Rol: Business Analyst & QA.

Objetivo: Encontrar "agujeros" lógicos en este flujo de usuario [Descripción del flujo].

Contexto: Los usuarios están logrando saltarse el paso de pago o duplicar pedidos.

Restricciones: Pensar como un usuario malicioso o confundido.

Expectativas: Escenarios de prueba donde la lógica falla y propuestas de "candados" lógicos.

Tono: Escéptico y detallista.`,
        system: "ROCKET",
        category: "CODE",
        tags: ["ROCKET", "CODE", "QA", "Logic"],
        variables: {},
        isFavorite: false,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        version: 1
    },
    {
        id: "imported-025",
        title: "El Corrector de Estilo",
        description: "Revisión de código estricta (Linter Humano).",
        content: `Rol: Tech Lead estricto.

Objetivo: Revisar este código y señalar malas prácticas, código muerto o variables mal nombradas.

Contexto: Preparación para merge a la rama principal (Master/Main).

Restricciones: Ser pedante con la consistencia y el estilo.

Expectativas: Lista de correcciones de estilo y mantenibilidad.

Tono: Estricto y educativo.`,
        system: "ROCKET",
        category: "CODE",
        tags: ["ROCKET", "CODE", "Review", "Style"],
        variables: {},
        isFavorite: false,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        version: 1
    },
    {
        id: "imported-026",
        title: "Database Deadlock",
        description: "Resolver interbloqueos SQL.",
        content: `Rol: DBA. Objetivo: Analizar y resolver interbloqueos en transacciones SQL.`,
        system: "FRAMEWORK",
        category: "DATA",
        tags: ["FRAMEWORK", "DATA", "SQL", "Deadlock"],
        variables: {},
        isFavorite: false,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        version: 1
    },
    {
        id: "imported-027",
        title: "Memory Leak",
        description: "Detectar fugas de memoria.",
        content: `Rol: Systems Engineer. Objetivo: Estrategia para detectar fugas de memoria en [App].`,
        system: "FRAMEWORK",
        category: "CODE",
        tags: ["FRAMEWORK", "CODE", "Memory", "Leak"],
        variables: {},
        isFavorite: false,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        version: 1
    },
    {
        id: "imported-028",
        title: "Error Handling",
        description: "Mejorar mensajes de error.",
        content: `Rol: Dev. Objetivo: Mejorar los mensajes de error para el usuario final.`,
        system: "FRAMEWORK",
        category: "CODE",
        tags: ["FRAMEWORK", "CODE", "UX", "Errors"],
        variables: {},
        isFavorite: false,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        version: 1
    },
    {
        id: "imported-029",
        title: "Dependency Hell",
        description: "Resolver conflictos de versiones.",
        content: `Rol: DevOps. Objetivo: Resolver conflictos de versiones en librerías.`,
        system: "FRAMEWORK",
        category: "CODE",
        tags: ["FRAMEWORK", "CODE", "DevOps", "Dependencies"],
        variables: {},
        isFavorite: false,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        version: 1
    },
    {
        id: "imported-030",
        title: "Browser Compatibility",
        description: "Predecir fallos cross-browser.",
        content: `Rol: Frontend QA. Objetivo: Predecir fallos en Safari/Firefox para código CSS moderno.`,
        system: "FRAMEWORK",
        category: "CODE",
        tags: ["FRAMEWORK", "CODE", "Frontend", "Testing"],
        variables: {},
        isFavorite: false,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        version: 1
    },
    {
        id: "imported-031",
        title: "El Scrum Master Planificador",
        description: "Crear Backlog priorizado.",
        content: `Rol: Scrum Master Certificado.

Objetivo: Crear un Backlog de Producto priorizado para [Proyecto].

Contexto: Proyecto nuevo con equipo de 5 personas.

Restricciones: Usar formato de User Stories ("Como [rol], quiero [acción], para [beneficio]").

Expectativas: Lista de 10 historias clave con Criterios de Aceptación para cada una.

Tono: Colaborativo y organizado.`,
        system: "ROCKET",
        category: "PRODUCTIVITY",
        tags: ["ROCKET", "PRODUCTIVITY", "Scrum", "Agile"],
        variables: {},
        isFavorite: false,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        version: 1
    },
    {
        id: "imported-032",
        title: "El Generador de Hoja de Ruta",
        description: "Crear Roadmap estratégico.",
        content: `Rol: Product Manager.

Objetivo: Crear un Roadmap de 6 meses para [Proyecto].

Contexto: Necesitamos alinear a los stakeholders (inversores/jefes).

Restricciones: Dividir en Q1 y Q2, marcar hitos (Milestones) y dependencias críticas.

Expectativas: Estructura visual (tabla o lista temporal) con entregables claros por mes.

Tono: Estratégico y confiable.`,
        system: "ROCKET",
        category: "STRATEGY",
        tags: ["ROCKET", "STRATEGY", "Product", "Roadmap"],
        variables: {},
        isFavorite: false,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        version: 1
    },
    {
        id: "imported-033",
        title: "El Gestor de Riesgos",
        description: "Matriz de riesgos y mitigación.",
        content: `Rol: Risk Manager.

Objetivo: Identificar los 5 mayores riesgos para el proyecto [Descripción] y sus planes de mitigación.

Contexto: Proyecto de alta incertidumbre tecnológica.

Restricciones: Evaluar Impacto (1-5) y Probabilidad (1-5).

Expectativas: Matriz de riesgos y acciones preventivas concretas para los riesgos de "Zona Roja".

Tono: Cauteloso y previsor.`,
        system: "ROCKET",
        category: "STRATEGY",
        tags: ["ROCKET", "STRATEGY", "Risk", "Management"],
        variables: {},
        isFavorite: false,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        version: 1
    },
    {
        id: "imported-034",
        title: "El Desglosador de Tareas (WBS)",
        description: "Estructura de Desglose de Trabajo.",
        content: `Rol: Project Manager (PMP).

Objetivo: Crear una Estructura de Desglose de Trabajo (WBS) para [Entregable grande].

Contexto: El equipo se siente abrumado por la magnitud de la tarea.

Restricciones: Desglosar hasta tareas que tomen máximo 2 días de trabajo.

Expectativas: Jerarquía de tareas (Fase > Tarea > Subtarea).

Tono: Analítico.`,
        system: "ROCKET",
        category: "PRODUCTIVITY",
        tags: ["ROCKET", "PRODUCTIVITY", "Management", "WBS"],
        variables: {},
        isFavorite: false,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        version: 1
    },
    {
        id: "imported-035",
        title: "El Facilitador de Retrospectivas",
        description: "Dinámica para retrospectiva de Sprint.",
        content: `Rol: Agile Coach.

Objetivo: Diseñar una dinámica para una retrospectiva de Sprint donde el equipo está desmotivado.

Contexto: Hubo muchos fallos en el último sprint y la moral está baja.

Restricciones: No buscar culpables, buscar soluciones sistémicas.

Expectativas: Agenda de la reunión, preguntas rompehielo y técnica de feedback (ej: Starfish, Velero).

Tono: Empático y motivador.`,
        system: "ROCKET",
        category: "PRODUCTIVITY",
        tags: ["ROCKET", "PRODUCTIVITY", "Agile", "Retrospective"],
        variables: {},
        isFavorite: false,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        version: 1
    },
    {
        id: "imported-036",
        title: "Estimación Tiempos",
        description: "Estimar esfuerzo con Fibonacci.",
        content: `Rol: Tech Lead. Objetivo: Estimar esfuerzo (Puntos de Historia) usando Fibonacci.`,
        system: "FRAMEWORK",
        category: "PRODUCTIVITY",
        tags: ["FRAMEWORK", "PRODUCTIVITY", "Agile", "Estimation"],
        variables: {},
        isFavorite: false,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        version: 1
    },
    {
        id: "imported-037",
        title: "Asignación Roles",
        description: "Definir matriz RACI.",
        content: `Rol: Manager. Objetivo: Definir matriz RACI (Responsible, Accountable...) para proyecto.`,
        system: "FRAMEWORK",
        category: "PRODUCTIVITY",
        tags: ["FRAMEWORK", "PRODUCTIVITY", "Management", "RACI"],
        variables: {},
        isFavorite: false,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        version: 1
    },
    {
        id: "imported-038",
        title: "Gestión Crisis",
        description: "Plan de comunicación ante caída servidor.",
        content: `Rol: Crisis Manager. Objetivo: Plan de comunicación ante caída del servidor.`,
        system: "FRAMEWORK",
        category: "STRATEGY",
        tags: ["FRAMEWORK", "STRATEGY", "Crisis", "Communication"],
        variables: {},
        isFavorite: false,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        version: 1
    },
    {
        id: "imported-039",
        title: "Onboarding Devs",
        description: "Checklist para nuevo programador.",
        content: `Rol: HR Tech. Objetivo: Checklist para primer día de nuevo programador.`,
        system: "FRAMEWORK",
        category: "PRODUCTIVITY",
        tags: ["FRAMEWORK", "PRODUCTIVITY", "HR", "Onboarding"],
        variables: {},
        isFavorite: false,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        version: 1
    },
    {
        id: "imported-040",
        title: "Selección Herramientas",
        description: "Comparativa Jira vs Trello vs Notion.",
        content: `Rol: CTO. Objetivo: Comparar Jira vs Trello vs Notion para el equipo.`,
        system: "FRAMEWORK",
        category: "PRODUCTIVITY",
        tags: ["FRAMEWORK", "PRODUCTIVITY", "Tools", "Agile"],
        variables: {},
        isFavorite: false,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        version: 1
    }
];
