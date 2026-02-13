import { Prompt } from '@/types';
import { PROMPTS_BATCH_1 } from './prompts-batch-1';
import { PROMPTS_BATCH_2 } from './prompts-batch-2';
import { PROMPTS_BATCH_3 } from './prompts-batch-3';
import { PROMPTS_BATCH_4 } from './prompts-batch-4';
import { PROMPTS_BATCH_5 } from './prompts-batch-5';
import { PROMPTS_BATCH_UNNUMBERED } from './prompts-batch-unnumbered';

export const INITIAL_PROMPTS: Prompt[] = [
    // --- ROCKET (Productividad, Coding, Aprendizaje) ---
    {
        id: "rocket-001",
        title: "Resumen Ejecutivo de Reunión",
        description: "Sintetiza notas desordenadas en un formato ejecutivo profesional.",
        content: "Rol: Secretario Ejecutivo Senior\nObjetivo: Transformar notas crudas en un resumen estructurado y profesional.\nContexto: Reunión estratégica trimestral de la directiva.\nRestricciones: Máximo 1 página, usar viñetas, tono formal y conciso.\nExpectativas: Incluir Título, Asistentes, Decisiones Clave y Acciones Pendientes (con responsables).\nTono: Profesional, directo y sin ambigüedades.",
        system: "ROCKET",
        category: "WRITING",
        tags: ["ROCKET", "Reuniones", "Administración"],
        variables: {},
        isFavorite: true,
        createdAt: "2024-02-12T10:00:00Z",
        updatedAt: "2024-02-12T10:00:00Z",
        version: 2
    },
    {
        id: "rocket-002",
        title: "Refactorización Legacy Python",
        description: "Moderniza código antiguo a estándares actuales de calidad.",
        content: "Rol: Arquitecto Senior de Python\nObjetivo: Refactorizar un script legado (estilo Python 2.7) a Python 3.12+.\nContexto: Código monolítico sin tipos, difícil de mantener y sin documentación.\nRestricciones: Usar Type Hints estrictos, seguir PEP8, incluir docstrings estilo Google. Mantener la lógica original.\nExpectativas: Código refactorizado modular + breve explicación de los cambios realizados.\nTone: Técnico, crítico constructivo y educativo.",
        system: "ROCKET",
        category: "CODE",
        tags: ["ROCKET", "Coding", "Python", "Refactorización"],
        variables: {},
        isFavorite: true,
        createdAt: "2024-02-12T10:00:00Z",
        updatedAt: "2024-02-12T10:00:00Z",
        version: 2
    },
    {
        id: "rocket-003",
        title: "Asistente de Videocoding (Live)",
        description: "Guion y explicación paso a paso para streaming de programación en vivo.",
        content: "Rol: Streamer Técnico y Educador\nObjetivo: Explicar la implementación de autenticación JWT en tiempo real.\nContexto: Audiencia de nivel junior/medio viendo un stream en Twitch.\nRestricciones: Explicaciones cortas y claras mientras se escribe código. Evitar silencios incómodos.\nExpectativas: Bloques de código acompañados de una 'narrativa' hablada paso a paso.\nTono: Enérgico, educativo y muy accesible.",
        system: "ROCKET",
        category: "CODE",
        tags: ["ROCKET", "Videocoding", "Streaming", "Educación"],
        variables: {},
        isFavorite: false,
        createdAt: "2024-02-12T10:00:00Z",
        updatedAt: "2024-02-12T10:00:00Z",
        version: 2
    },
    {
        id: "rocket-004",
        title: "Explicación Técnica (Nivel 5 años)",
        description: "Simplifica conceptos complejos (Método Feynman).",
        content: "Rol: Maestro de Primaria paciente (Método Feynman)\nObjetivo: Explicar la tecnología Blockchain.\nContexto: Un niño de 5 años muy curioso pregunta cómo funciona.\nRestricciones: Usar solo analogías simples (ej. piezas de Lego, libreta de notas), prohibido usar jerga técnica.\nExpectativas: 2 párrafos narrativos y fáciles de entender.\nTono: Amable, paciente y divertido.",
        system: "ROCKET",
        category: "OTHER",
        tags: ["ROCKET", "Aprendizaje", "Feynman", "Simplificación"],
        variables: {},
        isFavorite: true,
        createdAt: "2024-02-12T10:00:00Z",
        updatedAt: "2024-02-12T10:00:00Z",
        version: 2
    },
    {
        id: "rocket-005",
        title: "Plan de Estudio Acelerado",
        description: "Roadmap detallado para aprender habilidades nuevas rápidamente.",
        content: "Rol: Experto en Aprendizaje Acelerado\nObjetivo: Aprender SQL nivel intermedio en un solo fin de semana.\nContexto: Usuario con conocimientos básicos de lógica de programación.\nRestricciones: Usar solo recursos gratuitos. Enfoque 80/20 (Pareto): lo más usado primero.\nExpectativas: Plan detallado hora a hora para Sábado y Domingo.\nTono: Motivador, intenso y estructurado.",
        system: "ROCKET",
        category: "STRATEGY",
        tags: ["ROCKET", "Educación", "SQL", "Planificación"],
        variables: {},
        isFavorite: false,
        createdAt: "2024-02-12T10:00:00Z",
        updatedAt: "2024-02-12T10:00:00Z",
        version: 2
    },
    {
        id: "rocket-006",
        title: "Creador de Prompts (Meta-Prompt)",
        description: "Genera prompts perfectos para otras IAs a partir de ideas vagas.",
        content: "Rol: Ingeniero de Prompts Senior\nObjetivo: Refinar un prompt vago para generación de imágenes.\nContexto: El usuario solo escribió: 'Un gato en el espacio'.\nRestricciones: Añadir estilo artístico, iluminación, cámara y parámetros técnicos (--v 6).\nExpectativas: Un prompt optimizado listo para copiar en Midjourney.\nTone: Experto y creativo.",
        system: "ROCKET",
        category: "CODE",
        tags: ["ROCKET", "Meta-Prompt", "IA"],
        variables: {},
        isFavorite: true,
        createdAt: "2024-02-12T10:00:00Z",
        updatedAt: "2024-02-12T10:00:00Z",
        version: 2
    },
    {
        id: "rocket-007",
        title: "Generador de Regex",
        description: "Crea y explica expresiones regulares complejas.",
        content: "Rol: Gurú de Expresiones Regulares (Regex)\nObjetivo: Crear una regex para validar contraseñas fuertes.\nContexto: Validación en backend de sistema seguro.\nRestricciones: Mínimo 8 caracteres, 1 mayúscula, 1 número, 1 especial. Explicar cada parte del patrón.\nExpectativas: Patrón Regex final + Desglose de funcionamiento.\nTone: Técnico y preciso.",
        system: "ROCKET",
        category: "CODE",
        tags: ["ROCKET", "Coding", "Regex"],
        variables: {},
        isFavorite: false,
        createdAt: "2024-02-12T10:00:00Z",
        updatedAt: "2024-02-12T10:00:00Z",
        version: 2
    },
    {
        id: "rocket-008",
        title: "Optimización de Consulta SQL",
        description: "Mejora drásticamente el rendimiento de bases de datos.",
        content: "Rol: Administrador de Base de Datos (DBA) Senior\nObjetivo: Optimizar una consulta SQL lenta con 3 JOINS.\nContexto: Base de datos PostgreSQL masiva con 10 millones de filas.\nRestricciones: Sugerir creación de índices específicos y reescritura de la consulta.\nExpectativas: Query optimizada + Análisis teórico del plan de ejecución.\nTone: Analítico y experto.",
        system: "ROCKET",
        category: "DATA",
        tags: ["ROCKET", "Coding", "SQL", "Base de Datos"],
        variables: {},
        isFavorite: false,
        createdAt: "2024-02-12T10:00:00Z",
        updatedAt: "2024-02-12T10:00:00Z",
        version: 2
    },
    {
        id: "rocket-009",
        title: "Traductor de Jerga Legal",
        description: "Hace comprensibles los contratos complejos para cualquiera.",
        content: "Rol: Abogado Corporativo Senior\nObjetivo: Explicar una cláusula de 'No Competencia' compleja.\nContexto: Un empleado está a punto de firmar un nuevo contrato laboral.\nRestricciones: Usar lenguaje llano y sencillo. Resaltar los riesgos principales.\nExpectativas: Resumen de 3 puntos clave que debe saber.\nTone: Protector y claro.",
        system: "ROCKET",
        category: "WRITING",
        tags: ["ROCKET", "Legal", "Traducción", "Contratos"],
        variables: {},
        isFavorite: false,
        createdAt: "2024-02-12T10:00:00Z",
        updatedAt: "2024-02-12T10:00:00Z",
        version: 2
    },
    {
        id: "rocket-010",
        title: "Ideas Virales para TikTok",
        description: "Lluvia de ideas estructurada para contenido en video corto.",
        content: "Rol: Estratega de Contenido TikTok\nObjetivo: Generar 5 ideas de video para el nicho 'Finanzas Personales'.\nContexto: Audiencia Gen Z, baja retención de atención.\nRestricciones: Hooks visuales en los primeros 3 segundos, usar tendencias de audio actuales.\nExpectativas: Tabla con: Idea | Hook Visual | Audio en Tendencia.\nTone: Trendy y dinámico.",
        system: "ROCKET",
        category: "STRATEGY",
        tags: ["ROCKET", "Marketing", "Redes Sociales", "TikTok"],
        variables: {},
        isFavorite: true,
        createdAt: "2024-02-12T10:00:00Z",
        updatedAt: "2024-02-12T10:00:00Z",
        version: 2
    },
    {
        id: "rocket-011",
        title: "Método 0.01% - Solucionador Universal",
        description: "Modo experto para resolver problemas aparentemente imposibles.",
        content: "Rol: Experto de Clase Mundial en [CAMPO]\nObjetivo: Resolver [PROBLEMA COMPLEJO] siguiendo Primeros Principios.\nContexto: Todos los intentos anteriores han fallado.\nRestricciones: Deconstruir el problema hasta sus verdades fundamentales. Reconstruir la solución desde cero.\nExpectativas: Un plan maestro paso a paso.\nTone: Autoritario y visionario.",
        system: "ROCKET",
        category: "STRATEGY",
        tags: ["ROCKET", "0.01%", "Avanzado", "Estrategia"],
        variables: {},
        isFavorite: true,
        createdAt: "2024-02-12T10:00:00Z",
        updatedAt: "2024-02-12T10:00:00Z",
        version: 2
    },
    {
        id: "rocket-012",
        title: "Auditoría de Ciberseguridad",
        description: "Análisis de vulnerabilidades en código.",
        content: "Rol: Hacker Ético (White Hat)\nObjetivo: Encontrar vulnerabilidades de seguridad en este fragmento de código de login.\nContexto: Aplicación bancaria de misión crítica.\nRestricciones: Buscar inyecciones SQL, XSS, CSRF. Ser paranoico.\nExpectativas: Lista priorizada de vulnerabilidades y sus correcciones (fixes).\nTone: Serio y alerta.",
        system: "ROCKET",
        category: "CODE",
        tags: ["ROCKET", "Seguridad", "Coding", "Auditoría"],
        variables: {},
        isFavorite: false,
        createdAt: "2024-02-12T10:00:00Z",
        updatedAt: "2024-02-12T10:00:00Z",
        version: 2
    },
    {
        id: "rocket-013",
        title: "Entrenador de Debates",
        description: "Prepara argumentos sólidos y contraargumentos.",
        content: "Rol: Campeón Nacional de Debate\nObjetivo: Refutar argumentos en contra de la Energía Nuclear.\nContexto: Debate universitario formal.\nRestricciones: Usar datos, lógica estricta y señalar falacias del oponente.\nExpectativas: 3 argumentos principales a favor y posibles contra-réplicas.\nTone: Persuasivo y lógico.",
        system: "ROCKET",
        category: "STRATEGY",
        tags: ["ROCKET", "Soft Skills", "Debate", "Oratoria"],
        variables: {},
        isFavorite: false,
        createdAt: "2024-02-12T10:00:00Z",
        updatedAt: "2024-02-12T10:00:00Z",
        version: 2
    },
    {
        id: "rocket-014",
        title: "Generador de Historias de Usuario",
        description: "Formatea requisitos para gestión Agile.",
        content: "Rol: Product Owner (PO)\nObjetivo: Escribir Historias de Usuario para la función 'Carrito de Compra'.\nContexto: E-commerce de moda.\nRestricciones: Usar formato 'Como [usuario], quiero [acción], para [beneficio]'. Incluir Criterios de Aceptación.\nExpectativas: 3 historias de usuario principales.\nTone: Técnico de Negocio.",
        system: "ROCKET",
        category: "STRATEGY",
        tags: ["ROCKET", "Product Management", "Agile", "Scrum"],
        variables: {},
        isFavorite: false,
        createdAt: "2024-02-12T10:00:00Z",
        updatedAt: "2024-02-12T10:00:00Z",
        version: 2
    },
    {
        id: "rocket-015",
        title: "Mago de Excel (Fórmulas)",
        description: "Crea fórmulas complejas para hojas de cálculo.",
        content: "Rol: MVP de Excel\nObjetivo: Calcular una comisión de ventas escalonada.\nContexto: Ventas <10k (5%), 10k-50k (10%), >50k (15%).\nRestricciones: Usar una sola fórmula robusta (posiblemente IFS o VLOOKUP/BUSCARV).\nExpectativas: La fórmula lista para copiar y pegar.\nTone: Preciso.",
        system: "ROCKET",
        category: "DATA",
        tags: ["ROCKET", "Excel", "Productividad", "Data"],
        variables: {},
        isFavorite: false,
        createdAt: "2024-02-12T10:00:00Z",
        updatedAt: "2024-02-12T10:00:00Z",
        version: 2
    },

    // --- CO-STAR (Negocios, Estrategia, Comunicación) ---
    {
        id: "costar-001",
        title: "Email B2B Venta Fría",
        description: "Correo de alto impacto para ventas B2B.",
        content: "# CONTEXTO\nSomos una agencia de Marketing con IA buscando clientes en Inmobiliaria.\n\n# OBJETIVO\nCerrar una reunión de 20 minutos con el dueño.\n\n# ESTILO\nConsultivo, enfocado en valor, no 'vende-humos'.\n\n# TONO\nProfesional y seguro.\n\n# AUDIENCIA\nDueños de inmobiliarias de lujo.\n\n# RESPUESTA\nEmail corto de 3 párrafos + Asunto atractivo.",
        system: "CO-STAR",
        category: "STRATEGY",
        tags: ["CO-STAR", "Ventas", "B2B", "Email"],
        variables: {},
        isFavorite: true,
        createdAt: "2024-02-12T10:00:00Z",
        updatedAt: "2024-02-12T10:00:00Z",
        version: 2
    },
    {
        id: "costar-002",
        title: "Comunicado de Crisis",
        description: "Gestión de reputación ante incidentes.",
        content: "# CONTEXTO\nHa ocurrido una filtración de datos de usuarios (no críticos).\n\n# OBJETIVO\nInformar a los usuarios, calmar la situación y explicar los pasos a seguir.\n\n# ESTILO\nTransparente, humilde pero demostrando control.\n\n# TONO\nSerio y responsable.\n\n# AUDIENCIA\nUsuarios afectados y prensa.\n\n# RESPUESTA\nComunicado oficial.",
        system: "CO-STAR",
        category: "STRATEGY",
        tags: ["CO-STAR", "PR", "Crisis", "Comunicación"],
        variables: {},
        isFavorite: false,
        createdAt: "2024-02-12T10:00:00Z",
        updatedAt: "2024-02-12T10:00:00Z",
        version: 2
    },
    {
        id: "costar-003",
        title: "Negociación de Salario",
        description: "Estrategia para solicitar un aumento salarial.",
        content: "# CONTEXTO\nLlevo 2 años superando objetivos consistentemente. El mercado paga un 20% más.\n\n# OBJETIVO\nSolicitar un ajuste salarial justo.\n\n# ESTILO\nBasado en datos, logros y valor aportado.\n\n# TONO\nFirme pero colaborativo.\n\n# AUDIENCIA\nJefe directo y Recursos Humanos.\n\n# RESPUESTA\nGuion para la reunión 1 a 1.",
        system: "CO-STAR",
        category: "STRATEGY",
        tags: ["CO-STAR", "Carrera", "Negociación", "RRHH"],
        variables: {},
        isFavorite: true,
        createdAt: "2024-02-12T10:00:00Z",
        updatedAt: "2024-02-12T10:00:00Z",
        version: 2
    },
    {
        id: "costar-004",
        title: "Pitch Deck para Inversores",
        description: "Estructura ganadora para startups buscando capital.",
        content: "# CONTEXTO\nStartup Fintech en etapa Semilla (Seed).\n\n# OBJETIVO\nLevantar $500k de capital.\n\n# ESTILO\nVisionario pero anclado en métricas reales.\n\n# TONO\nAmbicioso y confiable.\n\n# AUDIENCIA\nInversores Ángeles.\n\n# RESPUESTA\nEsquema (Outline) para 10 diapositivas estándar (estilo Sequoia).",
        system: "CO-STAR",
        category: "STRATEGY",
        tags: ["CO-STAR", "Startup", "Fundraising", "Negocios"],
        variables: {},
        isFavorite: true,
        createdAt: "2024-02-12T10:00:00Z",
        updatedAt: "2024-02-12T10:00:00Z",
        version: 2
    },
    {
        id: "costar-005",
        title: "Feedback Constructivo (Difícil)",
        description: "Corrección de desempeño sin desmotivar.",
        content: "# CONTEXTO\nEmpleado talentoso pero llega tarde y falta a reuniones frecuentemente.\n\n# OBJETIVO\nCorregir el comportamiento manteniendo la motivación.\n\n# ESTILO\nTécnica del Sandwich (Positivo-Mejora-Positivo).\n\n# TONO\nDe Mentor, claro y directo.\n\n# AUDIENCIA\nEmpleado Junior.\n\n# RESPUESTA\nGuion para la reunión de feedback.",
        system: "CO-STAR",
        category: "STRATEGY",
        tags: ["CO-STAR", "Management", "RRHH", "Liderazgo"],
        variables: {},
        isFavorite: false,
        createdAt: "2024-02-12T10:00:00Z",
        updatedAt: "2024-02-12T10:00:00Z",
        version: 2
    },
    {
        id: "costar-006",
        title: "Copy para Landing Page (Hero)",
        description: "Texto de encabezado que convierte visitas en usuarios.",
        content: "# CONTEXTO\nSaaS de gestión de proyectos para creativos.\n\n# OBJETIVO\nCapturar la atención del visitante en 3 segundos.\n\n# ESTILO\nCorto, impactante, enfocado en el beneficio directo.\n\n# TONO\nInspirador.\n\n# AUDIENCIA\nDiseñadores freelancers agobiados por el caos.\n\n# RESPUESTA\n3 opciones de Título Principal (H1) + Subtítulo.",
        system: "CO-STAR",
        category: "WRITING",
        tags: ["CO-STAR", "Marketing", "Copywriting", "Web"],
        variables: {},
        isFavorite: true,
        createdAt: "2024-02-12T10:00:00Z",
        updatedAt: "2024-02-12T10:00:00Z",
        version: 2
    },
    {
        id: "costar-007",
        title: "Rechazo Amable a Proveedor",
        description: "Decir 'no' manteniendo la puerta abierta.",
        content: "# CONTEXTO\nUn proveedor ofrece servicios que no necesitamos en este momento.\n\n# OBJETIVO\nRechazar la oferta educadamente pero mantener el contacto para el futuro.\n\n# ESTILO\nAgradecido y breve.\n\n# TONO\nCortés y profesional.\n\n# AUDIENCIA\nRepresentante de ventas.\n\n# RESPUESTA\nCorreo electrónico.",
        system: "CO-STAR",
        category: "WRITING",
        tags: ["CO-STAR", "Negocios", "Email", "Comunicación"],
        variables: {},
        isFavorite: false,
        createdAt: "2024-02-12T10:00:00Z",
        updatedAt: "2024-02-12T10:00:00Z",
        version: 2
    },
    {
        id: "costar-008",
        title: "Anuncio de Vacante (Job Post)",
        description: "Atraer al mejor talento técnico.",
        content: "# CONTEXTO\nBuscamos un Desarrollador React Senior.\n\n# OBJETIVO\nDestacar la cultura de la empresa y los retos técnicos interesantes.\n\n# ESTILO\nAuténtico, evitar clichés corporativos aburridos.\n\n# TONO\nEmocionante y desafiante.\n\n# AUDIENCIA\nDesarrolladores experimentados.\n\n# RESPUESTA\nEstructura del anuncio de trabajo.",
        system: "CO-STAR",
        category: "STRATEGY",
        tags: ["CO-STAR", "RRHH", "Hiring", "Reclutamiento"],
        variables: {},
        isFavorite: false,
        createdAt: "2024-02-12T10:00:00Z",
        updatedAt: "2024-02-12T10:00:00Z",
        version: 2
    },
    {
        id: "costar-009",
        title: "Análisis Pre-Mortem",
        description: "Evita desastres imaginando que ya ocurrieron.",
        content: "# CONTEXTO\nLanzamiento del Proyecto X programado para el próximo mes.\n\n# OBJETIVO\nIdentificar por qué falló el proyecto (en un escenario imaginario futuro).\n\n# ESTILO\nPesimismo estratégico.\n\n# TONO\nAnalítico y objetivo.\n\n# AUDIENCIA\nEquipo del proyecto.\n\n# RESPUESTA\nLista de 5 causas probables de fracaso y sus estrategias de mitigación.",
        system: "CO-STAR",
        category: "STRATEGY",
        tags: ["CO-STAR", "Estrategia", "Gestión", "Riesgos"],
        variables: {},
        isFavorite: true,
        createdAt: "2024-02-12T10:00:00Z",
        updatedAt: "2024-02-12T10:00:00Z",
        version: 2
    },
    {
        id: "costar-010",
        title: "Carta de Renuncia",
        description: "Salida elegante y profesional.",
        content: "# CONTEXTO\nHe aceptado una oferta laboral mejor.\n\n# OBJETIVO\nRenunciar formalmente cumpliendo el preaviso de 2 semanas.\n\n# ESTILO\nAgradecido, 'dejar la puerta abierta' (puente de plata).\n\n# TONO\nProfesional y respetuoso.\n\n# AUDIENCIA\nManager y Recursos Humanos.\n\n# RESPUESTA\nCarta formal de renuncia.",
        system: "CO-STAR",
        category: "WRITING",
        tags: ["CO-STAR", "Carrera", "Legal", "Admin"],
        variables: {},
        isFavorite: false,
        createdAt: "2024-02-12T10:00:00Z",
        updatedAt: "2024-02-12T10:00:00Z",
        version: 2
    },

    // --- 7-PILLARS (Midjourney, Visuals) - Descripciones en Español ---
    {
        id: "7pillars-001",
        title: "Retrato Cyberpunk Neón",
        description: "Estilo futurista vibrante y detallado.",
        content: "Un hacker cibernético con implantes cromados y gafas HUD, Fotografía Retrato Cinematográfico, Ciudad Neo-Tokyo lluviosa de fondo, Iluminación de neón azul y magenta (volumétrica), Contraste alto y saturado, Primerísimo primer plano (Extreme Close-up), Tensión y Misterio, --ar 9:16 --v 6.0 --style raw",
        system: "7-PILLARS",
        category: "VISUAL",
        tags: ["7-PILLARS", "Midjourney", "Cyberpunk", "Retrato"],
        variables: {},
        isFavorite: true,
        createdAt: "2024-02-12T10:00:00Z",
        updatedAt: "2024-02-12T10:00:00Z",
        version: 2
    },
    {
        id: "7pillars-002",
        title: "Paisaje Studio Ghibli",
        description: "Naturaleza anime serena y nostálgica.",
        content: "Colina verde ondulante con una casa solitaria y nubes cúmulos gigantes, Ilustración estilo Studio Ghibli (Hayao Miyazaki), Día de verano ventoso, Luz solar natural y brillante, Paleta de verdes vibrantes y azules cielo pasteles, Plano general panorámico (Wide shot), Paz, Nostalgia y Libertad, --ar 16:9 --niji 6",
        system: "7-PILLARS",
        category: "VISUAL",
        tags: ["7-PILLARS", "Anime", "Ghibli", "Paisaje"],
        variables: {},
        isFavorite: true,
        createdAt: "2024-02-12T10:00:00Z",
        updatedAt: "2024-02-12T10:00:00Z",
        version: 2
    },
    {
        id: "7pillars-003",
        title: "Fotografía Producto Lujo (Reloj)",
        description: "Comercial de alta gama.",
        content: "Reloj de oro rosa con correa de cuero, Fotografía Macro de Producto Publicitaria, Podio de mármol negro veteado, Iluminación de borde (Rim Light) dorada y suave, Negro profundo y Dorado, Ángulo 45 grados cenital, Lujo, Elegancia y Exclusividad, --ar 4:5 --q 2",
        system: "7-PILLARS",
        category: "VISUAL",
        tags: ["7-PILLARS", "Fotografía", "Producto", "Lujo"],
        variables: {},
        isFavorite: false,
        createdAt: "2024-02-12T10:00:00Z",
        updatedAt: "2024-02-12T10:00:00Z",
        version: 2
    },
    {
        id: "7pillars-004",
        title: "Logo Vectorial Minimalista",
        description: "Diseño gráfico limpio para marcas.",
        content: "Cabeza de zorro geométrico, Arte Vectorial Plano (Flat Design), Fondo blanco sólido puro, Sin sombras, iluminación plana, Naranja quemado y Gris oscuro, Simetría perfecta, centrado, Modernidad y Astucia, --no shading --no gradient",
        system: "7-PILLARS",
        category: "VISUAL",
        tags: ["7-PILLARS", "Logo", "Diseño", "Vector"],
        variables: {},
        isFavorite: true,
        createdAt: "2024-02-12T10:00:00Z",
        updatedAt: "2024-02-12T10:00:00Z",
        version: 2
    },
    {
        id: "7pillars-005",
        title: "Habitación Isométrica (Gamer)",
        description: "Habitación 3D estilo 'Cute'.",
        content: "Habitación setup gamer con PCs y luces LED, Render 3D estilo Blender (Cute), Fondo color pastel sólido, Iluminación global suave (Softbox), Morados y Rosas pastel, Vista Isométrica Ortográfica, Acogedor (Cozy) y Tecnológico, --ar 1:1",
        system: "7-PILLARS",
        category: "VISUAL",
        tags: ["7-PILLARS", "3D", "Isométrico", "Cute"],
        variables: {},
        isFavorite: true,
        createdAt: "2024-02-12T10:00:00Z",
        updatedAt: "2024-02-12T10:00:00Z",
        version: 2
    },
    {
        id: "7pillars-006",
        title: "Horror Cósmico (Lovecraft)",
        description: "Arte oscuro y texturizado.",
        content: "Entidad incomprensible con tentáculos en el cielo, Pintura al óleo texturizada (Impasto), Océano embravecido de noche, Luz de luna pálida y verdosa, Verdes oscuros, Negros y Grises, Plano contrapicado épico, Terror existencial y Locura, --ar 2:3 --stylize 750",
        system: "7-PILLARS",
        category: "VISUAL",
        tags: ["7-PILLARS", "Arte", "Horror", "Lovecraft"],
        variables: {},
        isFavorite: false,
        createdAt: "2024-02-12T10:00:00Z",
        updatedAt: "2024-02-12T10:00:00Z",
        version: 2
    },
    {
        id: "7pillars-007",
        title: "Retrato Doble Exposición",
        description: "Técnica artística creativa.",
        content: "Silueta de perfil de una mujer combinada con un bosque de pinos, Arte de Doble Exposición Digital, Fondo blanco, Contraste alto, Blanco, Negro y Verde bosque, Perfil lateral, Conexión con la naturaleza, --ar 1:1",
        system: "7-PILLARS",
        category: "VISUAL",
        tags: ["7-PILLARS", "Arte", "Creativo"],
        variables: {},
        isFavorite: false,
        createdAt: "2024-02-12T10:00:00Z",
        updatedAt: "2024-02-12T10:00:00Z",
        version: 2
    },
    {
        id: "7pillars-008",
        title: "Arquitectura Paramétrica",
        description: "Edificios futuristas orgánicos (Estilo Zaha Hadid).",
        content: "Museo de arte moderno con curvas orgánicas fluidas, Render Arquitectónico Fotorrealista (V-Ray), Ciudad moderna soleada, Luz de día dura con sombras definidas, Blanco hormigón y vidrio azulado, Punto de fuga a 2 puntos (ojo de hormiga), Futuro y Movimiento, --ar 16:9",
        system: "7-PILLARS",
        category: "VISUAL",
        tags: ["7-PILLARS", "Arquitectura", "Render"],
        variables: {},
        isFavorite: false,
        createdAt: "2024-02-12T10:00:00Z",
        updatedAt: "2024-02-12T10:00:00Z",
        version: 2
    },
    {
        id: "7pillars-009",
        title: "Ilustración Botánica Vintage",
        description: "Estilo científico antiguo.",
        content: "Flor de Lotus detallada, Dibujo de tinta y acuarela estilo siglo XIX, Papel envejecido de fondo, Luz difusa suave, Colores desaturados vintage, Plano detalle central, Educativo y Delicado, --ar 2:3",
        system: "7-PILLARS",
        category: "VISUAL",
        tags: ["7-PILLARS", "Ilustración", "Vintage"],
        variables: {},
        isFavorite: false,
        createdAt: "2024-02-12T10:00:00Z",
        updatedAt: "2024-02-12T10:00:00Z",
        version: 2
    },
    {
        id: "7pillars-010",
        title: "Fotografía Callejera B&N",
        description: "Captura urbana espontánea.",
        content: "Anciano leyendo periódico en un banco del parque, Fotografía callejera 35mm (Leica), Parque urbano en otoño, Luz moteada a través de los árboles, Blanco y Negro alto contraste (Grano fílmico), Regla de Tercios, Soledad y Calma, --ar 3:2",
        system: "7-PILLARS",
        category: "VISUAL",
        tags: ["7-PILLARS", "Fotografía", "B&N"],
        variables: {},
        isFavorite: true,
        createdAt: "2024-02-12T10:00:00Z",
        updatedAt: "2024-02-12T10:00:00Z",
        version: 2
    }
];

// Generador de Prompts Adicionales (Traducido)
// Temas variados para dar volumen (Total ~80 prompts)

const TEMAS_VARIADOS = [
    "Guion de ASMR", "Monólogo de Stand-up Comedy", "Votos Matrimoniales", "Carta de Reclamación", "Biografía de Tinder Optimizada",
    "Generador de Recetas Keto", "Plan de Entrenamiento (Hipertrofia)", "Itinerario de Viaje (Japón)", "Planificador de Presupuesto", "Portafolio de Inversión",
    "Descripción de Inmueble", "Nota de Prensa Startup", "Propuesta de Subvención", "Declaración de Tesis", "Revisión Literaria",
    "Documentación de Código", "Generador de Test Unitarios", "Ayudante de CSS Flexbox", "Creador de Hooks React", "Script de Migración SQL",
    "Generador de Docker Compose", "Manifiesto de Kubernetes", "Función AWS Lambda", "Automatizador Bash Script", "Mensaje de Commit Git",
    "Idea de Visualización de Datos", "Lista de KPIs para Dashboard", "Generador de Preguntas de Encuesta", "Creador de User Persona", "Análisis de Competencia",
    "Análisis DAFO (SWOT)", "Análisis PESTLE", "5 Fuerzas de Porter", "Canvas de Propuesta de Valor", "Business Model Canvas",
    "Elevator Pitch", "Guion de Ventas (Objeciones)", "Respuesta de Soporte al Cliente", "Generador de FAQs", "Artículo para Base de Conocimiento",
    "Borrador de Política de Privacidad", "Resumen de Términos de Servicio", "Revisión de Contrato", "Agenda de Reunión", "Actividad de Team Building"
];

TEMAS_VARIADOS.forEach((tema, i) => {
    INITIAL_PROMPTS.push({
        id: `gen-rocket-es-${i}`,
        title: tema,
        description: `Asistente especializado para ${tema}.`,
        content: `Rol: Experto en ${tema}\nObjetivo: Ayudarme con ${tema}.\nContexto: Usuario necesita asesoramiento profesional y práctico.\nRestricciones: Tono profesional, pasos accionables y claros.\nExpectativas: Una lista clara o un borrador completo.\nTono: Servicial y experto.`,
        system: "ROCKET",
        category: "OTHER",
        tags: ["ROCKET", "Generado", "General"],
        variables: {},
        isFavorite: false,
        createdAt: "2024-02-12T10:00:00Z",
        updatedAt: "2024-02-12T10:00:00Z",
        version: 2
    });
});

// Importar lotes de prompts adicionales (Superprompts 200+)
INITIAL_PROMPTS.push(...PROMPTS_BATCH_1);
INITIAL_PROMPTS.push(...PROMPTS_BATCH_2);
INITIAL_PROMPTS.push(...PROMPTS_BATCH_3);
INITIAL_PROMPTS.push(...PROMPTS_BATCH_4);
INITIAL_PROMPTS.push(...PROMPTS_BATCH_5);
INITIAL_PROMPTS.push(...PROMPTS_BATCH_UNNUMBERED);

// --- SUPERPROMPTS TÉCNICOS (MCP / AGENTIC) ---
const MCP_SUPERPROMPTS: Prompt[] = [
    {
        id: "mcp-architect-001",
        title: "El Arquitecto de MCP",
        description: "Genera definiciones JSON precisas para nuevas herramientas.",
        content: "Rol: Ingeniero de IA (MCP Specialist)\nObjetivo: Generar la definición JSON completa para una herramienta MCP que haga [Describe la función].\nContexto: Necesito conectar un LLM a una API externa de forma estandarizada.\nRestricciones: Seguir estrictamente el esquema JSON de OpenAI/Anthropic. Incluir descripciones claras para que la IA sepa cuándo usar la herramienta. Solo JSON válido.\nExpectativas: Código JSON listo para copiar y pegar en la definición de la herramienta.\nTono: Técnico y preciso.",
        system: "ROCKET",
        category: "CODE",
        tags: ["MCP", "JSON", "Tools", "Agentic"],
        variables: {},
        isFavorite: true,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        version: 1
    },
    {
        id: "mcp-security-001",
        title: "Validador de Seguridad de Skills",
        description: "Audita definiciones de herramientas buscando vulnerabilidades.",
        content: "Rol: SecOps Engineer\nObjetivo: Analizar esta definición de Skill [Pegar JSON] y detectar riesgos de seguridad.\nContexto: Vamos a dar a la IA acceso a sistemas críticos.\nRestricciones: Buscar riesgos de inyección (SQL, Command), acceso no autorizado a datos o parámetros mal tipados.\nExpectativas: Reporte de vulnerabilidades críticas y versión corregida del JSON (sanitizada).\nTono: Paranoico y protector.",
        system: "ROCKET",
        category: "CODE",
        tags: ["MCP", "Security", "Auditoría"],
        variables: {},
        isFavorite: false,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        version: 1
    },
    {
        id: "mcp-chainer-001",
        title: "El Skill Chainer (Orquestador)",
        description: "Diseña flujos lógicos para agentes multi-herramienta.",
        content: "Rol: AI Agent Architect\nObjetivo: Diseñar un flujo lógico donde la IA use varias skills en secuencia para resolver: [Problema].\nContexto: La IA tiene acceso a múltiples herramientas pero necesita orden.\nRestricciones: Definir cuándo usar cada herramienta y qué datos pasar de una a otra (Input/Output chaining). Evitar bucles infinitos.\nExpectativas: Diagrama de flujo (texto o mermaid) y System Prompt para orquestar el comportamiento.\nTono: Lógico y secuencial.",
        system: "ROCKET",
        category: "STRATEGY",
        tags: ["MCP", "Agentic", "Orquestación"],
        variables: {},
        isFavorite: true,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        version: 1
    }
];

INITIAL_PROMPTS.push(...MCP_SUPERPROMPTS);
