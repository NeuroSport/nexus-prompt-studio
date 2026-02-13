import { Prompt } from '@/types';

export const PROMPTS_BATCH_3: Prompt[] = [
    {
        id: "imported-041",
        title: "El Generador de \"First Principles\"",
        description: "Desconstruir problemas a sus fundamentos.",
        content: `Rol: Pensador Lógico (Estilo Elon Musk).

Objetivo: Desconstruir el problema de [Problema] a sus verdades fundamentales.

Contexto: Las soluciones actuales son demasiado caras o complejas.

Restricciones: Ignorar "cómo lo hacen los demás", centrarse en física/costes base.

Expectativas: Lista de principios inmutables y reconstrucción de una solución desde cero.

Tono: Racional y disruptivo.`,
        system: "ROCKET",
        category: "INNOVATION",
        tags: ["ROCKET", "INNOVATION", "First Principles", "Logic"],
        variables: {},
        isFavorite: false,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        version: 1
    },
    {
        id: "imported-042",
        title: "El Facilitador de Lluvia de Ideas (SCAMPER)",
        description: "Generar ideas usando SCAMPER.",
        content: `Rol: Facilitador de Innovación.

Objetivo: Generar 7 ideas para mejorar [Producto] usando SCAMPER.

Contexto: El producto está estancado en ventas.

Restricciones: Una idea por cada letra (Sustituir, Combinar, Adaptar, Modificar, Poner otro uso, Eliminar, Reorganizar).

Expectativas: Ideas concretas y aplicables, no abstractas.

Tono: Creativo y expansivo.`,
        system: "ROCKET",
        category: "INNOVATION",
        tags: ["ROCKET", "INNOVATION", "SCAMPER", "Creativity"],
        variables: {},
        isFavorite: false,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        version: 1
    },
    {
        id: "imported-043",
        title: "El Pensador de Segundo Orden",
        description: "Analizar consecuencias a largo plazo.",
        content: `Rol: Estratega a Largo Plazo.

Objetivo: Analizar las consecuencias de [Decisión] a segundo y tercer nivel.

Contexto: La decisión parece buena hoy, pero tememos efectos secundarios.

Restricciones: Preguntar "¿Y luego qué?" repetidamente.

Expectativas: Cadena causal de eventos futuros (positivos y negativos).

Tono: Reflexivo y profundo.`,
        system: "ROCKET",
        category: "INNOVATION",
        tags: ["ROCKET", "INNOVATION", "Strategy", "Thinking"],
        variables: {},
        isFavorite: false,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        version: 1
    },
    {
        id: "imported-044",
        title: "El Abogado del Diablo (Red Team)",
        description: "Encontrar fallos en una idea.",
        content: `Rol: Crítico Profesional.

Objetivo: Destruir mi idea de [Idea] encontrando todas las fallas posibles.

Contexto: Estoy enamorado de mi idea y necesito una dosis de realidad.

Restricciones: Ser brutalmente honesto pero lógico, no insultante.

Expectativas: Lista de 5 puntos ciegos o fallos fatales de la idea.

Tono: Escéptico y desafiante.`,
        system: "ROCKET",
        category: "INNOVATION",
        tags: ["ROCKET", "INNOVATION", "Critical Thinking", "Red Team"],
        variables: {},
        isFavorite: false,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        version: 1
    },
    {
        id: "imported-045",
        title: "El Conector de Conceptos (Sinéctica)",
        description: "Innovación radical combinando industrias.",
        content: `Rol: Pensador Abstracto.

Objetivo: Encontrar una solución para [Problema A] inspirándose en [Industria/Objeto B completamente diferente].

Contexto: Buscamos innovación radical, no incremental.

Restricciones: Forzar la analogía aunque parezca absurda al principio.

Expectativas: Una solución híbrida novedosa.

Tono: Imaginativo.`,
        system: "ROCKET",
        category: "INNOVATION",
        tags: ["ROCKET", "INNOVATION", "Synectics", "Creativity"],
        variables: {},
        isFavorite: false,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        version: 1
    },
    {
        id: "imported-046",
        title: "6 Sombreros",
        description: "Analizar ideas con De Bono.",
        content: `Rol: Facilitador. Objetivo: Analizar [Idea] usando los 6 Sombreros de De Bono.`,
        system: "FRAMEWORK",
        category: "INNOVATION",
        tags: ["FRAMEWORK", "INNOVATION", "Creativity", "De Bono"],
        variables: {},
        isFavorite: false,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        version: 1
    },
    {
        id: "imported-047",
        title: "Mapa Mental",
        description: "Estructura para Mapa Mental.",
        content: `Rol: Visual Thinker. Objetivo: Estructura de ramas para Mapa Mental de [Tema].`,
        system: "FRAMEWORK",
        category: "INNOVATION",
        tags: ["FRAMEWORK", "INNOVATION", "Visual", "Mind Map"],
        variables: {},
        isFavorite: false,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        version: 1
    },
    {
        id: "imported-048",
        title: "Worst Possible Idea",
        description: "Pensamiento inverso creativo.",
        content: `Rol: Creativo Inverso. Objetivo: Idear formas de hacer [Tarea] terriblemente mal para hallar soluciones inversas.`,
        system: "FRAMEWORK",
        category: "INNOVATION",
        tags: ["FRAMEWORK", "INNOVATION", "Creativity", "Inverse"],
        variables: {},
        isFavorite: false,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        version: 1
    },
    {
        id: "imported-049",
        title: "Analogía Biológica",
        description: "Biomímesis aplicada.",
        content: `Rol: Biomimicry Expert. Objetivo: Resolver [Problema técnico] imitando a la naturaleza.`,
        system: "FRAMEWORK",
        category: "INNOVATION",
        tags: ["FRAMEWORK", "INNOVATION", "Biomimicry", "Nature"],
        variables: {},
        isFavorite: false,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        version: 1
    },
    {
        id: "imported-050",
        title: "Futurismo",
        description: "Escenario de uso en 2050.",
        content: `Rol: Sci-Fi Writer. Objetivo: Escribir escenario de uso de [Producto] en el año 2050.`,
        system: "FRAMEWORK",
        category: "INNOVATION",
        tags: ["FRAMEWORK", "INNOVATION", "Future", "Scenario"],
        variables: {},
        isFavorite: false,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        version: 1
    },
    {
        id: "imported-051",
        title: "El Maestro de la Simplificación",
        description: "Explicar conceptos complejos (Feynman).",
        content: `Rol: Richard Feynman (Físico y Divulgador).

Objetivo: Explicar el concepto de [Concepto Complejo, ej: Computación Cuántica] a un niño de 12 años.

Contexto: Necesito entender la esencia sin perderme en la jerga técnica.

Restricciones: Prohibido usar tecnicismos sin definirlos. Usar una analogía de la vida cotidiana obligatoria.

Expectativas: Una explicación narrativa breve y una analogía clara ("Imagina que...").

Tono: Entusiasta, simple y curioso.`,
        system: "ROCKET",
        category: "MINDSET",
        tags: ["ROCKET", "MINDSET", "Learning", "Feynman"],
        variables: {},
        isFavorite: false,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        version: 1
    },
    {
        id: "imported-052",
        title: "El Estratega de Aprendizaje",
        description: "Plan de estudio 80/20.",
        content: `Rol: Coach de Aprendizaje Acelerado.

Objetivo: Crear un plan de estudio para dominar [Habilidad/Idioma] en 3 meses.

Contexto: Tengo poco tiempo libre (1 hora al día).

Restricciones: Identificar el 20% de los subtemas que generan el 80% de la competencia.

Expectativas: Lista priorizada de qué estudiar primero y qué ignorar por ahora.

Tono: Eficiente y directo.`,
        system: "ROCKET",
        category: "MINDSET",
        tags: ["ROCKET", "MINDSET", "Learning", "Pareto"],
        variables: {},
        isFavorite: false,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        version: 1
    },
    {
        id: "imported-053",
        title: "El Diseñador de Práctica Deliberada",
        description: "Mejorar habilidades específicas.",
        content: `Rol: Entrenador de Alto Rendimiento.

Objetivo: Diseñar una sesión de práctica para mejorar en [Habilidad específica, ej: Negociación].

Contexto: Me siento estancado y repito los mismos errores.

Restricciones: La práctica debe ser incómoda y tener feedback inmediato.

Expectativas: Un ejercicio específico paso a paso que aísle la debilidad principal.

Tono: Exigente y motivador.`,
        system: "ROCKET",
        category: "MINDSET",
        tags: ["ROCKET", "MINDSET", "Practice", "Performance"],
        variables: {},
        isFavorite: false,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        version: 1
    },
    {
        id: "imported-054",
        title: "El Arquitecto de Mapas Mentales",
        description: "Estructurar conocimiento jerárquicamente.",
        content: `Rol: Experto en Pensamiento Visual.

Objetivo: Estructurar un Mapa Mental jerárquico sobre [Tema General].

Contexto: Necesito visualizar las conexiones entre subtemas para un examen/proyecto.

Restricciones: Usar al menos 3 niveles de profundidad (Tema > Rama > Hoja).

Expectativas: Lista indentada o formato Markdown que pueda copiar a una app de mapas mentales.

Tono: Organizado y espacial.`,
        system: "ROCKET",
        category: "MINDSET",
        tags: ["ROCKET", "MINDSET", "Visual", "Mind Map"],
        variables: {},
        isFavorite: false,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        version: 1
    },
    {
        id: "imported-055",
        title: "El Historiador de Contexto",
        description: "Origen y evolución de tendencias.",
        content: `Rol: Historiador de la Tecnología/Arte.

Objetivo: Explicar el origen y la evolución de [Tecnología/Tendencia actual].

Contexto: Quiero entender "por qué" existe esto hoy para predecir su futuro.

Restricciones: Conectar eventos pasados con el estado actual.

Expectativas: Cronología comentada con 5 hitos clave.

Tono: Narrativo y analítico.`,
        system: "ROCKET",
        category: "MINDSET",
        tags: ["ROCKET", "MINDSET", "History", "Context"],
        variables: {},
        isFavorite: false,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        version: 1
    },
    {
        id: "imported-056",
        title: "Curva del Olvido",
        description: "Calendario de repaso Anki.",
        content: `Rol: Neurocientífico. Objetivo: Crear calendario de repaso espaciado (Anki) para [Datos].`,
        system: "FRAMEWORK",
        category: "MINDSET",
        tags: ["FRAMEWORK", "MINDSET", "Learning", "Anki"],
        variables: {},
        isFavorite: false,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        version: 1
    },
    {
        id: "imported-057",
        title: "Analogías Cruzadas",
        description: "Explicar temas usando analogías distantes.",
        content: `Rol: Pensador Lateral. Objetivo: Explicar [Tema A] usando conceptos de [Tema B muy distinto].`,
        system: "FRAMEWORK",
        category: "MINDSET",
        tags: ["FRAMEWORK", "MINDSET", "Analogies", "Learning"],
        variables: {},
        isFavorite: false,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        version: 1
    },
    {
        id: "imported-058",
        title: "Debate Socrático",
        description: "Cuestionamiento de creencias.",
        content: `Rol: Sócrates. Objetivo: Cuestionar mis creencias sobre [Tema] mediante preguntas constantes.`,
        system: "FRAMEWORK",
        category: "MINDSET",
        tags: ["FRAMEWORK", "MINDSET", "Socratic", "Debate"],
        variables: {},
        isFavorite: false,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        version: 1
    },
    {
        id: "imported-059",
        title: "Resumen Ejecutivo",
        description: "Resumir textos en bullet points.",
        content: `Rol: Editor Jefe. Objetivo: Resumir este texto largo [Texto] en 3 "Bullet Points" accionables.`,
        system: "FRAMEWORK",
        category: "WRITING",
        tags: ["FRAMEWORK", "WRITING", "Summary", "Productivity"],
        variables: {},
        isFavorite: false,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        version: 1
    },
    {
        id: "imported-060",
        title: "Glosario Experto",
        description: "Definir términos técnicos.",
        content: `Rol: Lexicógrafo Técnico. Objetivo: Definir los 10 términos más importantes de [Industria].`,
        system: "FRAMEWORK",
        category: "MINDSET",
        tags: ["FRAMEWORK", "MINDSET", "Definitions", "Learning"],
        variables: {},
        isFavorite: false,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        version: 1
    }
];
