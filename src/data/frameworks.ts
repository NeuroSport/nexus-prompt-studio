import { SystemField } from "@/components/forge/system-schemas";

export interface Framework {
    id: string;
    label: string;
    description: string;
    group: string;
    fields: SystemField[];
    formula: string; // The step-by-step guide or formula text
    template: (input: Record<string, string>) => string;
}

export const FRAMEWORK_FIELDS_GENERIC: SystemField[] = [
    { id: "role", label: "Rol (Opcional)", placeholder: "Ej: Experto en el tema", type: "text", tooltip: "Define la perspectiva de la IA." },
    { id: "objective", label: "Objetivo / Problema", placeholder: "Ej: Analizar mi producto...", type: "textarea", tooltip: "Lo que quieres lograr." },
    { id: "context", label: "Contexto", placeholder: "Ej: Empresa B2B de software...", type: "textarea", tooltip: "Información de fondo clave." },
    { id: "constraints", label: "Restricciones", placeholder: "Ej: Formato tabla, tono formal...", type: "textarea", tooltip: "Reglas de formato o estilo." }
];

const buildPrompt = (name: string, concept: string, steps: string, v: Record<string, string>) => {
    return `### ROL
Actúa como experto en ${name} ${v.role ? `(${v.role})` : ''}.

### OBJETIVO
${v.objective || '[OBJETIVO]'}

### CONTEXTO
${v.context || '[CONTEXTO]'}

### MARCO DE TRABAJO: ${name.toUpperCase()}
**Concepto Central:** ${concept}

**Fórmula/Pasos a seguir:**
${steps}

### INSTRUCCIONES
Aplica los pasos anteriores estrictamente al objetivo y contexto proporcionados.
${v.constraints ? `\n### RESTRICCIONES\n${v.constraints}` : ''}`;
};

export const FRAMEWORKS: Framework[] = [
    // --- ESTRATEGIA DE NEGOCIO ---
    {
        id: "blue-ocean", label: "Blue Ocean Strategy", group: "Negocio", description: "Crear nuevos espacios de mercado.",
        fields: FRAMEWORK_FIELDS_GENERIC,
        formula: "1. Eliminar: Factores que la industria da por sentados sin valor.\n2. Reducir: Factores por debajo del estándar.\n3. Incrementar: Factores por encima del estándar.\n4. Crear: Factores nunca ofrecidos.",
        template: (v) => buildPrompt("Estrategia del Océano Azul",
            "Dejar de competir en mercados saturados creando nuevos espacios donde la competencia es irrelevante.",
            "1. Eliminar: Factores que la industria da por sentados sin valor.\n2. Reducir: Factores por debajo del estándar.\n3. Incrementar: Factores por encima del estándar.\n4. Crear: Factores nunca ofrecidos.", v)
    },
    {
        id: "jtbd", label: "Jobs to be Done (JTBD)", group: "Negocio", description: "Entender la motivación real del cliente.",
        fields: FRAMEWORK_FIELDS_GENERIC,
        formula: "1. Situación: Contexto del usuario.\n2. Motivación: Logro funcional, emocional y social.\n3. Resultado Esperado: Cómo se ve el éxito.",
        template: (v) => buildPrompt("Jobs to be Done",
            "El cliente no compra productos, 'contrata' soluciones para progresar en su vida.",
            "1. Situación: Contexto del usuario.\n2. Motivación: Logro funcional, emocional y social.\n3. Resultado Esperado: Cómo se ve el éxito.", v)
    },
    // --- MARKETING ---
    {
        id: "storybrand", label: "StoryBrand Framework", group: "Marketing", description: "Clarificar mensaje con estructura narrativa.",
        fields: FRAMEWORK_FIELDS_GENERIC,
        formula: "1. Un Personaje (Cliente)\n2. Tiene un Problema\n3. Conoce a un Guía (Tu Marca)\n4. Que le da un Plan\n5. Y le llama a la Acción\n6. Para evitar el Fracaso\n7. Y terminar en Éxito.",
        template: (v) => buildPrompt("StoryBrand (Donald Miller)",
            "El cliente es el Héroe, tú eres el Guía.",
            "1. Un Personaje (Cliente)\n2. Tiene un Problema\n3. Conoce a un Guía (Tu Marca)\n4. Que le da un Plan\n5. Y le llama a la Acción\n6. Para evitar el Fracaso\n7. Y terminar en Éxito.", v)
    },
    {
        id: "cialdini", label: "Cialdini's 6 Principles", group: "Marketing", description: "Gatillos psicológicos de persuasión.",
        fields: FRAMEWORK_FIELDS_GENERIC,
        formula: "1. Reciprocidad (Dar para recibir)\n2. Escasez (Lo que se acaba)\n3. Autoridad (Expertos)\n4. Consistencia (Ser fiel a uno mismo)\n5. Simpatía (Caer bien)\n6. Prueba Social (Lo que hacen otros)",
        template: (v) => buildPrompt("Principios de Persuasión de Cialdini",
            "Gatillos universales que impulsan el 'Sí'.",
            "1. Reciprocidad (Dar para recibir)\n2. Escasez (Lo que se acaba)\n3. Autoridad (Expertos)\n4. Consistencia (Ser fiel a uno mismo)\n5. Simpatía (Caer bien)\n6. Prueba Social (Lo que hacen otros)", v)
    },
    // --- PROGRAMACIÓN ---
    {
        id: "clean-arch", label: "Clean Architecture", group: "Sistemas", description: "Código desacoplado y mantenible.",
        fields: FRAMEWORK_FIELDS_GENERIC,
        formula: "Regla de Dependencia: Las dependencias solo apuntan hacia adentro (hacia el dominio).\nCapas: Entidades > Casos de Uso > Adaptadores > Frameworks.",
        template: (v) => buildPrompt("Clean Architecture (Uncle Bob)",
            "Separar responsabilidades en capas concéntricas.",
            "Regla de Dependencia: Las dependencias solo apuntan hacia adentro (hacia el dominio).\nCapas: Entidades > Casos de Uso > Adaptadores > Frameworks.", v)
    },
    {
        id: "solid", label: "SOLID Principles", group: "Sistemas", description: "Diseño de software robusto.",
        fields: FRAMEWORK_FIELDS_GENERIC,
        formula: "S: Single Responsibility\nO: Open/Closed\nL: Liskov Substitution\nI: Interface Segregation\nD: Dependency Inversion",
        template: (v) => buildPrompt("Principios SOLID",
            "5 reglas para software mantenible.",
            "S: Single Responsibility\nO: Open/Closed\nL: Liskov Substitution\nI: Interface Segregation\nD: Dependency Inversion", v)
    },
    // --- PRODUCTIVIDAD ---
    {
        id: "feynman", label: "Feynman Technique", group: "Aprendizaje", description: "Aprender enseñando simple.",
        fields: FRAMEWORK_FIELDS_GENERIC,
        formula: "1. Elige el concepto.\n2. Enséñalo a un niño (simplifica).\n3. Identifica lagunas.\n4. Usa analogías.",
        template: (v) => buildPrompt("Técnica Feynman",
            "Si no puedes explicarlo simple, no lo entiendes.",
            "1. Elige el concepto.\n2. Enséñalo a un niño (simplifica).\n3. Identifica lagunas.\n4. Usa analogías.", v)
    },
    {
        id: "eisenhower", label: "Eisenhower Matrix", group: "Productividad", description: "Priorización Urgente vs Importante.",
        fields: FRAMEWORK_FIELDS_GENERIC,
        formula: "1. Hacer (Urgente + Importante)\n2. Planificar (Importante + No Urgente)\n3. Delegar (Urgente + No Importante)\n4. Eliminar (Ni Urgente ni Importante)",
        template: (v) => buildPrompt("Matriz de Eisenhower",
            "Distinguir lo Urgente de lo Importante.",
            "1. Hacer (Urgente + Importante)\n2. Planificar (Importante + No Urgente)\n3. Delegar (Urgente + No Importante)\n4. Eliminar (Ni Urgente ni Importante)", v)
    },
    // --- PENSAMIENTO ---
    {
        id: "first-principles", label: "First Principles", group: "Innovación", description: "Razonar desde verdades fundamentales.",
        fields: FRAMEWORK_FIELDS_GENERIC,
        formula: "1. Identificar supuestos actuales.\n2. Descomponer en principios básicos.\n3. Reconstruir solución desde cero.",
        template: (v) => buildPrompt("First Principles Thinking",
            "Romper el problema hasta sus verdades fundamentales físicas/lógicas.",
            "1. Identificar supuestos actuales.\n2. Descomponer en principios básicos.\n3. Reconstruir solución desde cero.", v)
    },
    {
        id: "scamper", label: "SCAMPER", group: "Innovación", description: "Técnica de creatividad e ideación.",
        fields: FRAMEWORK_FIELDS_GENERIC,
        formula: "S: Sustituir\nC: Combinar\nA: Adaptar\nM: Modificar\nP: Poner en otro uso\nE: Eliminar\nR: Reorganizar",
        template: (v) => buildPrompt("SCAMPER",
            "Lista de chequeo para modificar algo existente.",
            "S: Sustituir\nC: Combinar\nA: Adaptar\nM: Modificar\nP: Poner en otro uso\nE: Eliminar\nR: Reorganizar", v)
    },
    // --- AGILE ---
    {
        id: "scrum", label: "Scrum Framework", group: "Agile", description: "Desarrollo iterativo en Sprints.",
        fields: FRAMEWORK_FIELDS_GENERIC,
        formula: "Roles: PO, Scrum Master, Team.\nArtefactos: Backlog, Incremento.\nEventos: Planning, Daily, Review, Retro.",
        template: (v) => buildPrompt("Scrum Framework",
            "Entrega de valor en ciclos cortos.",
            "Roles: PO, Scrum Master, Team.\nArtefactos: Backlog, Incremento.\nEventos: Planning, Daily, Review, Retro.", v)
    },
    {
        id: "kanban", label: "Kanban Method", group: "Agile", description: "Visualizar flujo y limitar WIP.",
        fields: FRAMEWORK_FIELDS_GENERIC,
        formula: "1. Visualizar trabajo (Tablero).\n2. Limitar WIP (Work In Progress).\n3. Gestionar flujo (Lead Time).",
        template: (v) => buildPrompt("Método Kanban",
            "Gestión visual del flujo de trabajo 'Just in Time'.",
            "1. Visualizar trabajo (Tablero).\n2. Limitar WIP (Work In Progress).\n3. Gestionar flujo (Lead Time).", v)
    },
    // --- DEV ---
    {
        id: "tdd", label: "TDD (Test Driven Dev)", group: "Sistemas", description: "Test antes que código.",
        fields: FRAMEWORK_FIELDS_GENERIC,
        formula: "1. Red: Escribir test que falla.\n2. Green: Código mínimo para pasar.\n3. Refactor: Limpiar sin romper.",
        template: (v) => buildPrompt("Test Driven Development (TDD)",
            "Red-Green-Refactor.",
            "1. Red: Escribir test que falla.\n2. Green: Código mínimo para pasar.\n3. Refactor: Limpiar sin romper.", v)
    },
    {
        id: "12-factor", label: "12-Factor App", group: "Sistemas", description: "Metodología para Apps SaaS/Cloud.",
        fields: FRAMEWORK_FIELDS_GENERIC,
        formula: "Claves: Codebase único, Dependencias explicitas, Configuración en entorno, Paridad Dev/Prod, Logs como streams, etc.",
        template: (v) => buildPrompt("The 12-Factor App",
            "Estándar para apps modernas y escalables.",
            "Claves: Codebase único, Dependencias explicitas, Configuración en entorno, Paridad Dev/Prod, Logs como streams, etc.", v)
    },
    // --- DATA ---
    {
        id: "data-storytelling", label: "Data Storytelling", group: "Data", description: "Datos + Narrativa + Visualización.",
        fields: FRAMEWORK_FIELDS_GENERIC,
        formula: "Tríada: Datos (Evidencia) + Narrativa (Contexto) + Visualización (Patrón).",
        template: (v) => buildPrompt("Data Storytelling",
            "Los datos solos no persuaden.",
            "Tríada: Datos (Evidencia) + Narrativa (Contexto) + Visualización (Patrón).", v)
    },
    {
        id: "dikw", label: "DIKW Pyramid", group: "Data", description: "Datos > Información > Conocimiento > Sabiduría.",
        fields: FRAMEWORK_FIELDS_GENERIC,
        formula: "1. Datos (Hechos crudos)\n2. Información (Con contexto)\n3. Conocimiento (Significado/Patrón)\n4. Sabiduría (Aplicación futura)",
        template: (v) => buildPrompt("Pirámide DIKW",
            "Jerarquía de valor de la información.",
            "1. Datos (Hechos crudos)\n2. Información (Con contexto)\n3. Conocimiento (Significado/Patrón)\n4. Sabiduría (Aplicación futura)", v)
    },
    // --- MENTALIDAD ---
    {
        id: "growth-mindset", label: "Growth Mindset", group: "Mentalidad", description: "Esfuerzo sobre Talento.",
        fields: FRAMEWORK_FIELDS_GENERIC,
        formula: "Growth Mindset: 'No lo sé todavía. Necesito otro método.'\nvs Fixed Mindset: 'No soy bueno en esto.'",
        template: (v) => buildPrompt("Mentalidad de Crecimiento (Carol Dweck)",
            "Las habilidades se desarrollan, no son fijas.",
            "Growth Mindset: 'No lo sé todavía. Necesito otro método.'\nvs Fixed Mindset: 'No soy bueno en esto.'", v)
    },
    {
        id: "hanlon-razor", label: "Hanlon's Razor", group: "Mentalidad", description: "No atribuir a maldad lo que es estupidez.",
        fields: FRAMEWORK_FIELDS_GENERIC,
        formula: "Nunca atribuyas a la maldad lo que puede explicarse por la estupidez, el descuido o la incompetencia.",
        template: (v) => buildPrompt("La Navaja de Hanlon",
            "Eliminar paranoia en conflictos.",
            "Nunca atribuyas a la maldad lo que puede explicarse por la estupidez, el descuido o la incompetencia.", v)
    },
    // --- EMPRENDIMIENTO ---
    {
        id: "lean-startup", label: "Lean Startup", group: "Negocio", description: "Build-Measure-Learn.",
        fields: FRAMEWORK_FIELDS_GENERIC,
        formula: "Ciclo: Construir (MVP) -> Medir (Datos) -> Aprender (Pivotar/Perseverar).",
        template: (v) => buildPrompt("Lean Startup",
            "Validación rápida de hipótesis.",
            "Ciclo: Construir (MVP) -> Medir (Datos) -> Aprender (Pivotar/Perseverar).", v)
    },
    {
        id: "long-tail", label: "The Long Tail", group: "Negocio", description: "Nichos vs Hits masivos.",
        fields: FRAMEWORK_FIELDS_GENERIC,
        formula: "Estrategia: Capturar la 'cola' de la demanda ignorada por los gigantes.",
        template: (v) => buildPrompt("The Long Tail (Chris Anderson)",
            "La suma de muchos nichos pequeños supera a los pocos hits.",
            "Estrategia: Capturar la 'cola' de la demanda ignorada por los gigantes.", v)
    },
    // --- EFICIENCIA ---
    {
        id: "pareto", label: "Pareto Principle (80/20)", group: "Eficiencia", description: "20% esfuerzo = 80% resultados.",
        fields: FRAMEWORK_FIELDS_GENERIC,
        formula: "Identificar el 20% de las causas que generan el 80% de los efectos positivos.",
        template: (v) => buildPrompt("Principio de Pareto",
            "Pocos vitales vs Muchos triviales.",
            "Identificar el 20% de las causas que generan el 80% de los efectos positivos.", v)
    },
    {
        id: "pomodoro", label: "Pomodoro Technique", group: "Eficiencia", description: "Bloques de trabajo intenso.",
        fields: FRAMEWORK_FIELDS_GENERIC,
        formula: "Ciclo: 25min Foco -> 5min Descanso. (Cada 4 ciclos, descanso largo).",
        template: (v) => buildPrompt("Técnica Pomodoro",
            "Gestión de energía, no solo de tiempo.",
            "Ciclo: 25min Foco -> 5min Descanso. (Cada 4 ciclos, descanso largo).", v)
    },
    // --- PENSAMIENTO CRÍTICO ---
    {
        id: "second-order", label: "Second Order Thinking", group: "Pensamiento", description: "¿y entonces qué?",
        fields: FRAMEWORK_FIELDS_GENERIC,
        formula: "Pregunta clave: '¿Y entonces qué?' repetidamente para ver efectos en cadena.",
        template: (v) => buildPrompt("Pensamiento de Segundo Orden",
            "Analizar consecuencias a largo plazo, no solo inmediatas.",
            "Pregunta clave: '¿Y entonces qué?' repetidamente para ver efectos en cadena.", v)
    },
    {
        id: "occam-razor", label: "Occam's Razor", group: "Pensamiento", description: "La solución simple suele ser correcta.",
        fields: FRAMEWORK_FIELDS_GENERIC,
        formula: "Ante igualdad de condiciones, prefiere la explicación o solución más sencilla.",
        template: (v) => buildPrompt("La Navaja de Ockham",
            "No multiplicar los entes sin necesidad.",
            "Ante igualdad de condiciones, prefiere la explicación o solución más sencilla.", v)
    },
    // --- DISEÑO ---
    {
        id: "design-thinking", label: "Design Thinking", group: "Diseño", description: "Innovación centrada en humano.",
        fields: FRAMEWORK_FIELDS_GENERIC,
        formula: "1. Empatizar\n2. Definir\n3. Idear\n4. Prototipar\n5. Testear",
        template: (v) => buildPrompt("Design Thinking",
            "Empatía antes que tecnología.",
            "1. Empatizar\n2. Definir\n3. Idear\n4. Prototipar\n5. Testear", v)
    },
    {
        id: "hook-model", label: "The Hook Model", group: "Diseño", description: "Crear productos adictivos/habitos.",
        fields: FRAMEWORK_FIELDS_GENERIC,
        formula: "1. Trigger (Disparador)\n2. Action (Acción)\n3. Variable Reward (Recompensa)\n4. Investment (Inversión)",
        template: (v) => buildPrompt("The Hook Model",
            "Cómo formar hábitos.",
            "1. Trigger (Disparador)\n2. Action (Acción)\n3. Variable Reward (Recompensa)\n4. Investment (Inversión)", v)
    },
    // --- CALIDAD ---
    {
        id: "six-sigma", label: "Six Sigma (DMAIC)", group: "Calidad", description: "Reducir defectos con datos.",
        fields: FRAMEWORK_FIELDS_GENERIC,
        formula: "DMAIC: Definir -> Medir -> Analizar -> Mejorar -> Controlar.",
        template: (v) => buildPrompt("Six Sigma",
            "Mejora de procesos basada en datos.",
            "DMAIC: Definir -> Medir -> Analizar -> Mejorar -> Controlar.", v)
    },
    {
        id: "swot", label: "SWOT Analysis", group: "Estrategia", description: "Fortalezas, Debilidades, Oportunidades.",
        fields: FRAMEWORK_FIELDS_GENERIC,
        formula: "Interno: Fortalezas y Debilidades.\nExterno: Oportunidades y Amenazas.",
        template: (v) => buildPrompt("Análisis FODA (SWOT)",
            "Visión 360 interna y externa.",
            "Interno: Fortalezas y Debilidades.\nExterno: Oportunidades y Amenazas.", v)
    },
    // --- CRECIMIENTO ---
    {
        id: "network-effects", label: "Network Effects", group: "Crecimiento", description: "Valor aumenta con usuarios.",
        fields: FRAMEWORK_FIELDS_GENERIC,
        formula: "Directos (WhatsApp) vs Indirectos (Marketplaces).",
        template: (v) => buildPrompt("Efectos de Red",
            "El valor del producto crece con cada usuario nuevo.",
            "Directos (WhatsApp) vs Indirectos (Marketplaces).", v)
    },
    {
        id: "maslow", label: "Maslow's Hierarchy", group: "Psicología", description: "Jerarquía de necesidades.",
        fields: FRAMEWORK_FIELDS_GENERIC,
        formula: "Niveles: Fisiológicas > Seguridad > Afiliación > Reconocimiento > Autorrealización.",
        template: (v) => buildPrompt("Pirámide de Maslow",
            "No vender autorrealización al hambriento.",
            "Niveles: Fisiológicas > Seguridad > Afiliación > Reconocimiento > Autorrealización.", v)
    },
    // --- NUEVAS ADICIONES (31-40) ---
    {
        id: "mcp-skills", label: "MCP & Skills Agent", group: "Tecnología", description: "El 'USB Universal' para conectar IAs con herramientas reales.",
        fields: FRAMEWORK_FIELDS_GENERIC,
        formula: "🔬 FICHA TÉCNICA\n\nOrigen: Anthropic (2024).\n\nConcepto Central: Protocolo estándar para que la IA deje de ser un oráculo aislado y tenga 'manos' (herramientas) y 'ojos' (contexto).\n\nComponentes:\n1. Cliente (Tu App)\n2. Host MCP (Intermediario)\n3. Skills (Ej: 'Leer Fichero', 'Ejecutar SQL')\n\nPor qué funciona: Transforma el prompt de texto en acciones ejecutables.",
        template: (v) => buildPrompt("Model Context Protocol (MCP)",
            "Transforma a la IA en un Agente con herramientas reales.",
            "1. Cliente (Interfaz)\n2. Servidor MCP (Intermediario)\n3. Skills (Herramientas: buscar, código, etc.)", v)
    },
    {
        id: "ooda-loop", label: "OODA Loop", group: "Estrategia", description: "Ciclo de decisión militar para entornos de alta velocidad.",
        fields: FRAMEWORK_FIELDS_GENERIC,
        formula: "🔬 FICHA TÉCNICA\n\nOrigen: John Boyd (Piloto de combate USAF).\n\nConcepto Central: Quien complete el ciclo de decisión más rápido, gana. La duda mata.\n\nFases:\n1. Observar (Datos crudos)\n2. Orientar (Filtrar por cultura/experiencia - CLAVE)\n3. Decidir (Hipótesis)\n4. Actuar (Testear)\n\nPor qué funciona: Evita la parálisis por análisis en crisis.",
        template: (v) => buildPrompt("OODA Loop (John Boyd)",
            "Ciclo de decisión rápido para entornos caóticos.",
            "1. Observar (Datos)\n2. Orientar (Análisis/Cultura)\n3. Decidir (Hipótesis)\n4. Actuar (Ejecución)", v)
    },
    {
        id: "okr", label: "OKR Framework", group: "Negocio", description: "Sistema de metas de Google/Intel.",
        fields: FRAMEWORK_FIELDS_GENERIC,
        formula: "🔬 FICHA TÉCNICA\n\nOrigen: Andy Grove (Intel) / John Doerr (Google).\n\nConcepto Central: Alinear a la organización con metas ambiciosas pero medibles.\n\nEstructura:\n- Objetivo (O): El 'Qué'. Inspirador y cualitativo.\n- Resultados Clave (KR): El 'Cómo'. Cuantitativo, con fecha y métrica.\n\nPor qué funciona: Fuerza a la IA a ser específica y no dar consejos vagos.",
        template: (v) => buildPrompt("OKR (Objectives & Key Results)",
            "Alineación de metas ambiciosas con métricas claras.",
            "Objetivo (O): QUÉ lograr (Inspirador, Cualitativo).\nResultados Clave (KR): CÓMO medirlo (Cuantitativo, con fecha).", v)
    },
    {
        id: "zettelkasten", label: "Zettelkasten Method", group: "Aprendizaje", description: "Gestión del conocimiento como red neuronal.",
        fields: FRAMEWORK_FIELDS_GENERIC,
        formula: "🔬 FICHA TÉCNICA\n\nOrigen: Niklas Luhmann (Sociólogo).\n\nConcepto Central: El conocimiento no es una caja (carpetas), es una red. Una idea conecta con otra.\n\nReglas:\n1. Notas Atómicas (Una sola idea por nota)\n2. Enlaces (Conectar con lo existente)\n3. Notas Permanentes (Tus propias palabras)\n\nPor qué funciona: Ayuda a la IA a estructurar conceptos complejos.",
        template: (v) => buildPrompt("Método Zettelkasten",
            "Gestión del conocimiento interconectado.",
            "1. Notas atómicas (una idea).\n2. Enlaces (conexiones).\n3. Notas permanentes (propias palabras).", v)
    },
    {
        id: "aarrr", label: "AARRR (Pirate Metrics)", group: "Crecimiento", description: "El embudo de Growth Hacking definitivo.",
        fields: FRAMEWORK_FIELDS_GENERIC,
        formula: "🔬 FICHA TÉCNICA\n\nOrigen: Dave McClure (500 Startups).\n\nConcepto Central: Las 5 etapas de vida de un usuario en un producto digital.\n\nFases:\n1. Adquisición (¿Cómo llegan?)\n2. Activación (¿Disfrutan la 1ª vez?)\n3. Retención (¿Vuelven?)\n4. Recomendación (¿Traen amigos?)\n5. Ingresos (¿Pagan?)\n\nPor qué funciona: Diagnóstico preciso de fugas en el negocio.",
        template: (v) => buildPrompt("AARRR Framework",
            "Métricas clave para startups.",
            "1. Acquisition (Adquisición)\n2. Activation (Activación)\n3. Retention (Retención)\n4. Referral (Recomendación)\n5. Revenue (Ingresos)", v)
    },
    {
        id: "cynefin", label: "Cynefin Framework", group: "Estrategia", description: "Brújula para tomar decisiones según el caos.",
        fields: FRAMEWORK_FIELDS_GENERIC,
        formula: "🔬 FICHA TÉCNICA\n\nOrigen: Dave Snowden (IBM).\n\nConcepto Central: No todos los problemas se resuelven igual. Clasifica antes de actuar.\n\nDominios:\n- Simple: Causa-Efecto obvia (Mejores prácticas)\n- Complicado: Requiere expertos (Buenas prácticas)\n- Complejo: Prueba y error (Prácticas emergentes)\n- Caótico: Actuar para estabilizar (Prácticas novedosas)\n\nPor qué funciona: Da contexto situacional a la IA.",
        template: (v) => buildPrompt("Cynefin Framework",
            "Adaptar la respuesta al tipo de problema.",
            "Dominios: Simple (Best Practice), Complicado (Expertos), Complejo (Emergente), Caótico (Respuesta Rápida).", v)
    },
    {
        id: "5-whys", label: "The 5 Whys", group: "Calidad", description: "Excavadora de causa raíz.",
        fields: FRAMEWORK_FIELDS_GENERIC,
        formula: "🔬 FICHA TÉCNICA\n\nOrigen: Sakichi Toyoda (Toyota).\n\nConcepto Central: Los problemas visibles son solo síntomas. La enfermedad real está 5 capas abajo.\n\nMétodo: Preguntar '¿Por qué?' cinco veces consecutivas ante un fallo.\n\nPor qué funciona: Convierte a la IA en un auditor implacable.",
        template: (v) => buildPrompt("The 5 Whys (Toyota)",
            "Descubrir la causa raíz, no solo el síntoma.",
            "Preguntar '¿Por qué?' 5 veces sucesivas para llegar a la raíz del problema.", v)
    },
    {
        id: "moscow", label: "MoSCoW Method", group: "Producto", description: "Priorización para lanzamientos realistas.",
        fields: FRAMEWORK_FIELDS_GENERIC,
        formula: "🔬 FICHA TÉCNICA\n\nOrigen: Dai Clegg (Oracle).\n\nConcepto Central: Si todo es importante, nada es importante. Discrimina requisitos.\n\nCategorías:\n- Must: Vital (Si falla, cancelamos)\n- Should: Importante (Dolería no tenerlo)\n- Could: Deseable (Si sobra tiempo)\n- Won't: Descartado por ahora\n\nPor qué funciona: Ayuda a la IA a diseñar MVPs viables.",
        template: (v) => buildPrompt("Método MoSCoW",
            "Priorización clara para lanzamientos.",
            "Must have (Vital)\nShould have (Importante)\nCould have (Deseable)\nWon't have (Descartado)", v)
    },
    {
        id: "double-diamond", label: "Double Diamond", group: "Diseño", description: "Mapa del proceso creativo.",
        fields: FRAMEWORK_FIELDS_GENERIC,
        formula: "🔬 FICHA TÉCNICA\n\nOrigen: Design Council UK.\n\nConcepto Central: No resuelvas el problema incorrecto. Diverge (abre opciones) y Converge (selecciona).\n\nFases:\n1. Descubrir (Divergir en el problema)\n2. Definir (Converger en el problema)\n3. Desarrollar (Divergir en la solución)\n4. Entregar (Converger en la solución)\n\nPor qué funciona: Estructura la creatividad.",
        template: (v) => buildPrompt("Double Diamond Design",
            "Proceso de diseño estructurado.",
            "1. Descubrir (Divergir)\n2. Definir (Convergir)\n3. Desarrollar (Divergir)\n4. Entregar (Convergir)", v)
    },
    {
        id: "kaizen", label: "Kaizen Philosophy", group: "Eficiencia", description: "Mejora continua del 1%.",
        fields: FRAMEWORK_FIELDS_GENERIC,
        formula: "🔬 FICHA TÉCNICA\n\nOrigen: Masaaki Imai (Japón).\n\nConcepto Central: Grandes cambios asustan. Pequeños cambios diarios son imparables.\n\nCiclo:\nEstandarizar proceso -> Medirlo -> Encontrar fricción -> Eliminarla -> Repetir.\n\nPor qué funciona: Enfoca a la IA en optimización granular.",
        template: (v) => buildPrompt("Filosofía Kaizen",
            "Mejora continua incremental.",
            "Ciclo infinito: Estandarizar -> Medir -> Encontrar Fricción -> Eliminar -> Estandarizar.", v)
    },
    // --- ARTEFACTOS DE INGENIERÍA (TECH & DEV) ---
    {
        id: "adr", label: "ADR (Architecture Decision)", group: "Ingeniería", description: "Registro de decisiones técnicas críticas.",
        fields: FRAMEWORK_FIELDS_GENERIC,
        formula: "🔬 FICHA TÉCNICA\n\nPróposito: Documentar decisiones técnicas para evitar discusiones circulares y pérdida de contexto histórico.\n\nEstructura:\n1. Título\n2. Estado (Aceptado/Rechazado)\n3. Contexto (¿Cuál es el problema?)\n4. Decisión (¿Qué elegimos?)\n5. Consecuencias (Pros y Contras)\n\nÚsalo cuando: Elijas una tecnología, patrón o estructura importante.",
        template: (v) => buildPrompt("Architecture Decision Record (ADR)",
            "Documento formal para registrar decisiones arquitectónicas.",
            "1. Título\n2. Estado\n3. Contexto\n4. Decisión\n5. Consecuencias (Positivas/Negativas)", v)
    },
    {
        id: "rfc", label: "RFC (Request for Comments)", group: "Ingeniería", description: "Propuesta técnica para discusión.",
        fields: FRAMEWORK_FIELDS_GENERIC,
        formula: "🔬 FICHA TÉCNICA\n\nPróposito: Buscar feedback del equipo antes de escribir una sola línea de código complejo.\n\nEstructura:\n1. Resumen\n2. Motivación (¿Por qué?)\n3. Diseño Detallado\n4. Inconvenientes (Drawbacks)\n5. Alternativas Descartadas\n6. Preguntas Abiertas\n\nÚsalo cuando: Vayas a implementar algo que afecte a otros sistemas.",
        template: (v) => buildPrompt("Request for Comments (RFC)",
            "Documento de propuesta técnica para revisión.",
            "1. Resumen\n2. Motivación\n3. Diseño Detallado\n4. Inconvenientes\n5. Alternativas\n6. Preguntas", v)
    },
    {
        id: "sdd", label: "SDD (System Design Doc)", group: "Ingeniería", description: "El plano arquitectónico del sistema.",
        fields: FRAMEWORK_FIELDS_GENERIC,
        formula: "🔬 FICHA TÉCNICA\n\nPróposito: Definir la arquitectura completa de un sistema antes de construirlo.\n\nEstructura:\n1. Arquitectura Alto Nivel\n2. Diagrama Componentes\n3. Base de Datos (Schema)\n4. APIs\n5. Seguridad\n6. Escalabilidad\n\nÚsalo cuando: Inicies un proyecto nuevo o un módulo mayor.",
        template: (v) => buildPrompt("System Design Document (SDD)",
            "Plano técnico detallado del sistema.",
            "1. Arquitectura Alto Nivel\n2. Componentes\n3. DB Schema\n4. APIs\n5. Seguridad\n6. Escalabilidad", v)
    },
    {
        id: "post-mortem", label: "Post-Mortem (Blameless)", group: "Ingeniería", description: "Informe de incidentes sin culpa.",
        fields: FRAMEWORK_FIELDS_GENERIC,
        formula: "🔬 FICHA TÉCNICA\n\nPróposito: Aprender de los errores para que no se repitan, sin buscar culpables.\n\nEstructura:\n1. Resumen del Impacto\n2. Cronología (Timeline)\n3. Causa Raíz (5 Whys)\n4. Acciones Correctivas\n\nÚsalo cuando: Haya un incidente de producción o caída de servicio.",
        template: (v) => buildPrompt("Blameless Post-Mortem",
            "Análisis de incidente enfocado en la mejora del sistema.",
            "1. Resumen Impacto\n2. Timeline\n3. Causa Raíz\n4. Acciones Correctivas", v)
    },
    // --- ARTEFACTOS DE PRODUCTO (PRODUCT MANAGEMENT) ---
    {
        id: "prd", label: "PRD (Product Requirements)", group: "Producto", description: "La 'biblia' de una funcionalidad.",
        fields: FRAMEWORK_FIELDS_GENERIC,
        formula: "🔬 FICHA TÉCNICA\n\nPróposito: Alinear a Producto, Diseño e Ingeniería sobre qué construir y por qué.\n\nEstructura:\n1. Problema del Usuario\n2. Objetivos (y No-Objetivos)\n3. Historias de Usuario\n4. Requisitos Funcionales\n5. Métricas de Éxito\n6. Diseño Preliminar\n\nÚsalo cuando: Inicies una nueva feature.",
        template: (v) => buildPrompt("Product Requirements Document (PRD)",
            "Especificación funcional completa para desarrollo.",
            "1. Problema\n2. Objetivos/No-Objetivos\n3. Historias de Usuario\n4. Requisitos\n5. Métricas\n6. Diseño", v)
    },
    {
        id: "journey-map", label: "Customer Journey Map", group: "Producto", description: "Mapa de la experiencia del cliente.",
        fields: FRAMEWORK_FIELDS_GENERIC,
        formula: "🔬 FICHA TÉCNICA\n\nPróposito: Visualizar la experiencia completa del usuario para encontrar fricciones.\n\nFases (Descubrimiento -> Compra -> Retención):\n- Acción del Usuario\n- Punto de Contacto\n- Emoción\n- Fricciones\n- Oportunidades\n\nÚsalo cuando: Quieras mejorar la UX global.",
        template: (v) => buildPrompt("Customer Journey Map",
            "Visualización paso a paso de la experiencia de usuario.",
            "Fases: Descubrimiento > Compra > Uso > Retención.\nPara cada fase: Acción, Punto de Contacto, Emoción, Fricción.", v)
    },
    {
        id: "release-notes", label: "Release Notes", group: "Producto", description: "Comunicación de actualizaciones.",
        fields: FRAMEWORK_FIELDS_GENERIC,
        formula: "🔬 FICHA TÉCNICA\n\nPróposito: Comunicar valor a los usuarios sobre lo nuevo.\n\nEstructura:\n1. Resumen Ejecutivo\n2. ¡Nuevo! (Features con valor)\n3. Mejoras (Refinamientos)\n4. Bug Fixes (Correcciones)\n\nÚsalo cuando: Publiques una nueva versión.",
        template: (v) => buildPrompt("Release Notes Pro",
            "Comunicado de actualización centrado en el valor.",
            "1. Resumen Ejecutivo\n2. Nuevas Features\n3. Mejoras\n4. Bug Fixes", v)
    },
    // --- ARTEFACTOS DE NEGOCIO (BUSINESS & OPS) ---
    {
        id: "sop", label: "SOP (Standard Procedure)", group: "Negocio", description: "Manual de instrucciones paso a paso.",
        fields: FRAMEWORK_FIELDS_GENERIC,
        formula: "🔬 FICHA TÉCNICA\n\nPróposito: Estandarizar tareas repetitivas para delegar sin errores.\n\nEstructura:\n1. Propósito\n2. Alcance\n3. Responsables\n4. Glosario\n5. Procedimiento (Checklist)\n6. Casos de Error\n\nÚsalo cuando: Quieras que algo se haga siempre igual.",
        template: (v) => buildPrompt("Standard Operating Procedure (SOP)",
            "Manual operativo estandarizado.",
            "1. Propósito\n2. Alcance\n3. Procedimiento Paso a Paso\n4. Checklist de Verificación", v)
    },
    {
        id: "pitch-deck", label: "Pitch Deck (Sequoia)", group: "Negocio", description: "Presentación para inversores.",
        fields: FRAMEWORK_FIELDS_GENERIC,
        formula: "🔬 FICHA TÉCNICA\n\nPróposito: Convencer a inversores de apostar por tu visión.\n\nEstructura (10 Slides):\n1. Propósito\n2. Problema\n3. Solución\n4. ¿Por qué ahora?\n5. Mercado\n6. Competencia\n7. Producto\n8. Modelo de Negocio\n9. Equipo\n10. Finanzas\n\nÚsalo cuando: Busques levantar capital.",
        template: (v) => buildPrompt("Pitch Deck (Sequoia Structure)",
            "Estructura probada para convencer a inversores.",
            "1. Problem\n2. Solution\n3. Why Now?\n4. Market Size\n5. Competition\n6. Product\n7. Business Model\n8. Team\n9. Financials", v)
    },
    {
        id: "sla", label: "SLA (Service Agreement)", group: "Negocio", description: "Acuerdo de nivel de servicio.",
        fields: FRAMEWORK_FIELDS_GENERIC,
        formula: "🔬 FICHA TÉCNICA\n\nPróposito: Definir expectativas claras con el cliente para evitar demandas.\n\nEstructura:\n1. Descripción del Servicio\n2. Garantía (Uptime)\n3. Tiempos de Respuesta\n4. Penalizaciones\n5. Exclusiones\n\nÚsalo cuando: Vendas servicios B2B recurrentes.",
        template: (v) => buildPrompt("Service Level Agreement (SLA)",
            "Contrato de expectativas de servicio.",
            "1. Alcance del Servicio\n2. Métricas de Nivel de Servicio (Uptime/Response)\n3. Penalizaciones\n4. Exclusiones", v)
    },
    {
        id: "exec-summary", label: "Executive Summary", group: "Negocio", description: "Resumen de 1 página para el CEO.",
        fields: FRAMEWORK_FIELDS_GENERIC,
        formula: "🔬 FICHA TÉCNICA\n\nPróposito: Resumir informes complejos para gente ocupada.\n\nEstructura:\n1. Problema Central\n2. Hallazgos Clave\n3. Recomendación Principal\n4. Impacto Financiero\n5. Próximos Pasos\n\nÚsalo cuando: Envíes reportes a directivos.",
        template: (v) => buildPrompt("Executive Summary",
            "Resumen de alto nivel para toma de decisiones.",
            "1. Problema\n2. Recomendación\n3. Impacto Financiero\n4. Próximos Pasos", v)
    },
    // --- ARTEFACTOS DE MARKETING ---
    {
        id: "creative-brief", label: "Creative Brief", group: "Marketing", description: "Instrucciones para diseñadores/agencias.",
        fields: FRAMEWORK_FIELDS_GENERIC,
        formula: "🔬 FICHA TÉCNICA\n\nPróposito: Alinear la visión creativa antes de diseñar.\n\nEstructura:\n1. Background\n2. Público Objetivo (Persona)\n3. Mensaje Único\n4. Tono\n5. Entregables\n6. Presupuesto/Plazos\n\nÚsalo cuando: Encargues una campaña o diseño.",
        template: (v) => buildPrompt("Creative Brief",
            "Hoja de ruta para equipos creativos.",
            "1. Background\n2. Target Audience\n3. Key Message\n4. Tone of Voice\n5. Deliverables", v)
    },
    {
        id: "rfp", label: "RFP (Request for Proposal)", group: "Marketing", description: "Propuesta comercial B2B.",
        fields: FRAMEWORK_FIELDS_GENERIC,
        formula: "🔬 FICHA TÉCNICA\n\nPróposito: Persuadir a una gran empresa para que te contrate.\n\nEstructura:\n1. Entendimiento de la Necesidad\n2. Propuesta Técnica\n3. Cronograma\n4. Equipo Clave\n5. Presupuesto Desglosado\n\nÚsalo cuando: Respondas a licitaciones.",
        template: (v) => buildPrompt("RFP Response (B2B Proposal)",
            "Propuesta formal de servicios.",
            "1. Understanding of Needs\n2. Proposed Solution\n3. Implementation Plan\n4. Team & Budget", v)
    },
    {
        id: "gtm", label: "GTM Strategy (Go-To-Market)", group: "Marketing", description: "Plan de lanzamiento al mercado.",
        fields: FRAMEWORK_FIELDS_GENERIC,
        formula: "🔬 FICHA TÉCNICA\n\nPróposito: Asegurar que un producto llegue a los clientes correctos.\n\nEstructura:\n1. Audiencia\n2. Posicionamiento/Mensaje\n3. Pricing\n4. Canales\n5. Plan de Lanzamiento (Pre-During-Post)\n\nÚsalo cuando: Lances un producto nuevo.",
        template: (v) => buildPrompt("Go-To-Market Strategy (GTM)",
            "Plan maestro de lanzamiento.",
            "1. Target Audience\n2. Value Proposition\n3. Pricing Strategy\n4. Distribution Channels\n5. Launch Timeline", v)
    }
];
