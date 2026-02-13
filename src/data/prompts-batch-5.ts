import { Prompt } from '@/types';

export const PROMPTS_BATCH_5: Prompt[] = [
    {
        id: "imported-081",
        title: "El Priorizador Implacable (Eisenhower)",
        description: "Clasificar tareas por urgencia e importancia.",
        content: `Rol: Chief of Staff.

Objetivo: Clasificar esta lista de 20 tareas [Lista] en la Matriz de Eisenhower.

Contexto: Me siento abrumado y todo parece urgente.

Restricciones: Solo puede haber 3 tareas en "Importante y Urgente" (Hacer ya).

Expectativas: Tareas divididas en: Hacer, Planificar, Delegar y Eliminar.

Tono: Autoritario y ordenado.`,
        system: "ROCKET",
        category: "PRODUCTIVITY",
        tags: ["ROCKET", "PRODUCTIVITY", "Eisenhower", "Prioritization"],
        variables: {},
        isFavorite: false,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        version: 1
    },
    {
        id: "imported-082",
        title: "El Organizador de Flujo (GTD)",
        description: "Procesar bandeja de entrada mental.",
        content: `Rol: Coach de Productividad (David Allen).

Objetivo: Procesar este "dump cerebral" de ideas y pendientes [Lista].

Contexto: Tengo muchas cosas en la cabeza sin orden.

Restricciones: Clasificar en: Próximas Acciones (con verbo accionable), Proyectos, A la espera, Algún día.

Expectativas: Lista limpia y procesada lista para un gestor de tareas.

Tono: Tranquilizador y metódico.`,
        system: "ROCKET",
        category: "PRODUCTIVITY",
        tags: ["ROCKET", "PRODUCTIVITY", "GTD", "Organization"],
        variables: {},
        isFavorite: false,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        version: 1
    },
    {
        id: "imported-083",
        title: "El Guardián del Foco (Deep Work)",
        description: "Diseñar ritual de trabajo profundo.",
        content: `Rol: Especialista en Atención.

Objetivo: Diseñar un ritual de "Trabajo Profundo" para [Profesión].

Contexto: Sufro de interrupciones constantes y multitarea.

Restricciones: Bloques de min 90 minutos, reglas para el entorno y tecnología.

Expectativas: Protocolo paso a paso para entrar en estado de flujo.

Tono: Zen y disciplinado.`,
        system: "ROCKET",
        category: "PRODUCTIVITY",
        tags: ["ROCKET", "PRODUCTIVITY", "Deep Work", "Focus"],
        variables: {},
        isFavorite: false,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        version: 1
    },
    {
        id: "imported-084",
        title: "El Optimizador de Reuniones",
        description: "Agenda eficiente para reuniones.",
        content: `Rol: Facilitador Eficiente.

Objetivo: Crear la agenda para una reunión de 30 minutos sobre [Tema].

Contexto: Las reuniones suelen alargarse y no tener conclusiones.

Restricciones: Incluir objetivo claro, tiempo por punto y "Action Items" finales.

Expectativas: Agenda minuto a minuto.

Tono: Directo y respetuoso del tiempo.`,
        system: "ROCKET",
        category: "PRODUCTIVITY",
        tags: ["ROCKET", "PRODUCTIVITY", "Meetings", "Efficiency"],
        variables: {},
        isFavorite: false,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        version: 1
    },
    {
        id: "imported-085",
        title: "El Auditor de Hábitos (Atomic Habits)",
        description: "Diseñar sistema de hábitos.",
        content: `Rol: James Clear (Experto en Hábitos).

Objetivo: Diseñar un sistema para adquirir el hábito de [Hábito, ej: Leer a diario].

Contexto: Lo intento pero fallo a los 3 días.

Restricciones: Usar las 4 leyes: Hacerlo obvio, atractivo, fácil y satisfactorio.

Expectativas: Plan de implementación concreto con "Stacking" (apilamiento de hábitos).

Tono: Práctico y conductual.`,
        system: "ROCKET",
        category: "PRODUCTIVITY",
        tags: ["ROCKET", "PRODUCTIVITY", "Habits", "Behavior"],
        variables: {},
        isFavorite: false,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        version: 1
    },
    {
        id: "imported-086",
        title: "Time Blocking",
        description: "Horario semanal por bloques.",
        content: `Rol: Asistente Ejecutivo. Objetivo: Crear horario semanal por bloques temáticos para [Rol].`,
        system: "FRAMEWORK",
        category: "PRODUCTIVITY",
        tags: ["FRAMEWORK", "PRODUCTIVITY", "Time Management", "Schedule"],
        variables: {},
        isFavorite: false,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        version: 1
    },
    {
        id: "imported-087",
        title: "Batching",
        description: "Agrupar tareas similares.",
        content: `Rol: Efficiency Expert. Objetivo: Agrupar tareas similares de [Lista] para hacerlas en lote.`,
        system: "FRAMEWORK",
        category: "PRODUCTIVITY",
        tags: ["FRAMEWORK", "PRODUCTIVITY", "Batching", "Efficiency"],
        variables: {},
        isFavorite: false,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        version: 1
    },
    {
        id: "imported-088",
        title: "Delegación",
        description: "Instrucciones de delegación.",
        content: `Rol: Manager. Objetivo: Redactar instrucción clara para delegar [Tarea compleja] a un asistente.`,
        system: "FRAMEWORK",
        category: "PRODUCTIVITY",
        tags: ["FRAMEWORK", "PRODUCTIVITY", "Delegation", "Management"],
        variables: {},
        isFavorite: false,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        version: 1
    },
    {
        id: "imported-089",
        title: "Review Semanal",
        description: "Checklist de revisión.",
        content: `Rol: Coach. Objetivo: Crear checklist de preguntas para la revisión de viernes por la tarde.`,
        system: "FRAMEWORK",
        category: "PRODUCTIVITY",
        tags: ["FRAMEWORK", "PRODUCTIVITY", "Review", "GTD"],
        variables: {},
        isFavorite: false,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        version: 1
    },
    {
        id: "imported-090",
        title: "Energy Management",
        description: "Alinear tareas con energía.",
        content: `Rol: Biohacker. Objetivo: Alinear tareas complejas con picos de energía (Cronotipo) del usuario.`,
        system: "FRAMEWORK",
        category: "PRODUCTIVITY",
        tags: ["FRAMEWORK", "PRODUCTIVITY", "Biohacking", "Energy"],
        variables: {},
        isFavorite: false,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        version: 1
    },
    {
        id: "imported-091",
        title: "El Narrador de Datos",
        description: "Data Storytelling para ejecutivos.",
        content: `Rol: Data Journalist.

Objetivo: Convertir este set de datos aburrido [Datos] en una historia convincente para el CEO.

Contexto: Hay que justificar presupuesto mostrando el crecimiento.

Restricciones: No solo dar números, explicar el "insight" y la recomendación.

Expectativas: Un párrafo narrativo y sugerencia de qué gráfico visual usar.

Tono: Persuasivo y basado en evidencia.`,
        system: "ROCKET",
        category: "DATA",
        tags: ["ROCKET", "DATA", "Storytelling", "Analysis"],
        variables: {},
        isFavorite: false,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        version: 1
    },
    {
        id: "imported-092",
        title: "El Arquitecto de KPIs",
        description: "Definir KPIs críticos.",
        content: `Rol: Director de Operaciones.

Objetivo: Definir los 5 KPIs (Indicadores Clave) críticos para medir la salud de [Negocio].

Contexto: Actualmente medimos demasiadas cosas irrelevantes (Vanity Metrics).

Restricciones: KPIs deben ser accionables y alineados con objetivos de negocio.

Expectativas: Nombre del KPI, fórmula de cálculo y por qué importa.

Tono: Estratégico.`,
        system: "ROCKET",
        category: "DATA",
        tags: ["ROCKET", "DATA", "KPIs", "Metrics"],
        variables: {},
        isFavorite: false,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        version: 1
    },
    {
        id: "imported-093",
        title: "El Analista de Sentimiento",
        description: "Análisis de sentimiento (NLP).",
        content: `Rol: Linguista Computacional.

Objetivo: Analizar el tono y sentimiento de estas 10 reseñas de clientes [Reseñas].

Contexto: Queremos entender la emoción subyacente, no solo la queja superficial.

Restricciones: Clasificar en Positivo/Neutro/Negativo e identificar palabras clave recurrentes.

Expectativas: Resumen ejecutivo del "ánimo" del cliente.

Tono: Objetivo y empático.`,
        system: "ROCKET",
        category: "DATA",
        tags: ["ROCKET", "DATA", "NLP", "Sentiment"],
        variables: {},
        isFavorite: false,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        version: 1
    },
    {
        id: "imported-094",
        title: "El Traductor de Excel",
        description: "Crear fórmulas complejas.",
        content: `Rol: Excel MVP.

Objetivo: Crear una fórmula compleja (o Script Google Apps) para [Tarea, ej: cruzar dos tablas].

Contexto: Hago esto manualmente cada semana y pierdo 2 horas.

Restricciones: Usar funciones modernas (XLOOKUP, FILTER) si es posible.

Expectativas: La fórmula lista para copiar y explicación de cómo funciona.

Tono: Técnico y servicial.`,
        system: "ROCKET",
        category: "DATA",
        tags: ["ROCKET", "DATA", "Excel", "Automation"],
        variables: {},
        isFavorite: false,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        version: 1
    },
    {
        id: "imported-095",
        title: "El Detector de Anomalías",
        description: "Analizar series temporales.",
        content: `Rol: Data Scientist.

Objetivo: Analizar esta serie temporal de ventas [Datos] y detectar si hay anomalías.

Contexto: Hubo una caída extraña el martes pasado.

Restricciones: Considerar estacionalidad (fines de semana, festivos).

Expectativas: Hipótesis de por qué ocurrió la anomalía basada en el patrón.

Tono: Investigativo.`,
        system: "ROCKET",
        category: "DATA",
        tags: ["ROCKET", "DATA", "Anomalies", "Data Science"],
        variables: {},
        isFavorite: false,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        version: 1
    },
    {
        id: "imported-096",
        title: "SQL Query Builder",
        description: "Consulta SQL compleja.",
        content: `Rol: Data Engineer. Objetivo: Crear consulta SQL para extraer [Datos específicos] de 3 tablas unidas.`,
        system: "FRAMEWORK",
        category: "DATA",
        tags: ["FRAMEWORK", "DATA", "SQL", "Engineering"],
        variables: {},
        isFavorite: false,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        version: 1
    },
    {
        id: "imported-097",
        title: "A/B Test Calculator",
        description: "Significancia estadística.",
        content: `Rol: Estadístico. Objetivo: Calcular si la diferencia de conversión entre A y B es estadísticamente significativa.`,
        system: "FRAMEWORK",
        category: "DATA",
        tags: ["FRAMEWORK", "DATA", "Statistics", "A/B Test"],
        variables: {},
        isFavorite: false,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        version: 1
    },
    {
        id: "imported-098",
        title: "Trend Spotter",
        description: "Identificar tendencias.",
        content: `Rol: Market Analyst. Objetivo: Identificar 3 tendencias emergentes en los datos de búsqueda de [Industria].`,
        system: "FRAMEWORK",
        category: "DATA",
        tags: ["FRAMEWORK", "DATA", "Trends", "Analysis"],
        variables: {},
        isFavorite: false,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        version: 1
    },
    {
        id: "imported-099",
        title: "Dashboard Design",
        description: "Layout de dashboard.",
        content: `Rol: UI Data Designer. Objetivo: Describir el layout ideal para un dashboard ejecutivo en Tableau/PowerBI.`,
        system: "FRAMEWORK",
        category: "DATA",
        tags: ["FRAMEWORK", "DATA", "Dashboard", "Visualization"],
        variables: {},
        isFavorite: false,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        version: 1
    },
    {
        id: "imported-100",
        title: "Data Cleaning",
        description: "Limpieza de datos.",
        content: `Rol: Data Wrangler. Objetivo: Escribir script (Python/R) para limpiar valores nulos y duplicados en un CSV.`,
        system: "FRAMEWORK",
        category: "DATA",
        tags: ["FRAMEWORK", "DATA", "Cleaning", "Python"],
        variables: {},
        isFavorite: false,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        version: 1
    }
];
