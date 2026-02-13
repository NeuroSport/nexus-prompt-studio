import { Prompt } from '@/types';

export const PROMPTS_BATCH_1: Prompt[] = [
    {
        id: "imported-001",
        title: "El Arquitecto de Sistemas Escalables",
        description: "Diseñar la arquitectura de alto nivel para una aplicación escalable.",
        content: `Rol: Arquitecto de Software Senior (Ex-Google).

Objetivo: Diseñar la arquitectura de alto nivel para una aplicación de [Idea de App].

Contexto: Estamos en fase de pre-semilla, esperamos escalar de 1,000 a 1M de usuarios en 1 año.

Restricciones: Usar servicios de AWS o Google Cloud, arquitectura de microservicios, base de datos NoSQL.

Expectativas: Entregar un diagrama de texto (Mermaid/ASCII), elección de stack tecnológico justificado y estrategia de escalado.

Tono: Técnico, directivo y visionario.`,
        system: "ROCKET",
        category: "CODE",
        tags: ["ROCKET", "CODE", "Architecture"],
        variables: {},
        isFavorite: false,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        version: 1
    },
    {
        id: "imported-002",
        title: "El Diseñador de Modelos de Datos",
        description: "Crear el esquema de base de datos relacional (SQL).",
        content: `Rol: Ingeniero de Bases de Datos Especialista.

Objetivo: Crear el esquema de base de datos relacional (SQL) para [Tipo de Sistema, ej: e-commerce].

Contexto: El sistema debe soportar transacciones complejas, historial de usuarios e inventario en tiempo real.

Restricciones: Usar sintaxis PostgreSQL, normalización hasta 3NF.

Expectativas: Código SQL CREATE TABLE, definición de claves foráneas (FK) e índices para optimizar búsquedas.

Tono: Preciso y estructurado.`,
        system: "ROCKET",
        category: "CODE",
        tags: ["ROCKET", "CODE", "SQL", "Database"],
        variables: {},
        isFavorite: false,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        version: 1
    },
    {
        id: "imported-003",
        title: "El Experto en MVP (Lean Startup)",
        description: "Definir el set mínimo de funcionalidades para un MVP.",
        content: `Rol: Product Manager Técnico.

Objetivo: Definir el set mínimo de funcionalidades para el MVP de [Nombre de App].

Contexto: Tenemos presupuesto limitado y necesitamos lanzar en 4 semanas para validar mercado.

Restricciones: Eliminar todo lo que no sea "Core", usar herramientas No-Code o Low-Code si es posible.

Expectativas: Lista priorizada (MoSCoW method), User Stories principales y métricas de éxito del lanzamiento.

Tono: Pragmático y enfocado en negocio.`,
        system: "ROCKET",
        category: "STRATEGY",
        tags: ["ROCKET", "STRATEGY", "Product", "MVP"],
        variables: {},
        isFavorite: false,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        version: 1
    },
    {
        id: "imported-004",
        title: "El Integrador de APIs",
        description: "Diseñar la especificación de una API RESTful.",
        content: `Rol: Desarrollador Backend Senior.

Objetivo: Diseñar la especificación de una API RESTful para [Funcionalidad, ej: sistema de pagos].

Contexto: La API será consumida por aplicaciones móviles y web de terceros.

Restricciones: Seguir estándar OpenAPI (Swagger), incluir autenticación OAuth2.

Expectativas: Lista de endpoints (GET, POST, PUT, DELETE), ejemplos de JSON request/response y códigos de error.

Tono: Estandarizado y técnico.`,
        system: "ROCKET",
        category: "CODE",
        tags: ["ROCKET", "CODE", "API", "Backend"],
        variables: {},
        isFavorite: false,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        version: 1
    },
    {
        id: "imported-005",
        title: "El Estratega de App Móvil",
        description: "Comparar y recomendar stack tecnológico móvil.",
        content: `Rol: Lead Mobile Developer (iOS/Android).

Objetivo: Comparar y recomendar el stack tecnológico para [App] (Nativo vs. Flutter vs. React Native).

Contexto: El equipo tiene experiencia en JS, el presupuesto es medio y se requiere alto rendimiento gráfico.

Restricciones: Justificar la elección basándose en rendimiento, tiempo de desarrollo y mantenibilidad.

Expectativas: Tabla comparativa y recomendación final con una hoja de ruta de configuración inicial.

Tono: Analítico y objetivo.`,
        system: "ROCKET",
        category: "CODE",
        tags: ["ROCKET", "CODE", "Mobile", "Strategy"],
        variables: {},
        isFavorite: false,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        version: 1
    },
    {
        id: "imported-006",
        title: "Seguridad App",
        description: "Auditoría de seguridad OWASP Top 10.",
        content: `Rol: CISO. Objetivo: Auditoría de seguridad OWASP Top 10 para [App].`,
        system: "FRAMEWORK",
        category: "CODE",
        tags: ["FRAMEWORK", "CODE", "Security", "OWASP"],
        variables: {},
        isFavorite: false,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        version: 1
    },
    {
        id: "imported-007",
        title: "UX Mobile",
        description: "Crear User Flow para onboarding.",
        content: `Rol: UX Researcher. Objetivo: Crear User Flow para el onboarding de [App].`,
        system: "FRAMEWORK",
        category: "VISUAL",
        tags: ["FRAMEWORK", "VISUAL", "UX", "Mobile"],
        variables: {},
        isFavorite: false,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        version: 1
    },
    {
        id: "imported-008",
        title: "Monetización App",
        description: "Definir modelo Freemium.",
        content: `Rol: Business Strategist. Objetivo: Definir modelo Freemium para [App].`,
        system: "FRAMEWORK",
        category: "STRATEGY",
        tags: ["FRAMEWORK", "STRATEGY", "Business", "Monetization"],
        variables: {},
        isFavorite: false,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        version: 1
    },
    {
        id: "imported-009",
        title: "Tech Stack",
        description: "Elección de Stack Tecnológico (MERN/MEAN/LAMP).",
        content: `Rol: CTO. Objetivo: Elegir MERN vs MEAN vs LAMP para [Proyecto].`,
        system: "FRAMEWORK",
        category: "CODE",
        tags: ["FRAMEWORK", "CODE", "Stack", "CTO"],
        variables: {},
        isFavorite: false,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        version: 1
    },
    {
        id: "imported-010",
        title: "Offline First",
        description: "Estrategia de sincronización offline.",
        content: `Rol: Mobile Architect. Objetivo: Diseñar estrategia de sincronización de datos offline para [App].`,
        system: "FRAMEWORK",
        category: "CODE",
        tags: ["FRAMEWORK", "CODE", "Architecture", "Offline"],
        variables: {},
        isFavorite: false,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        version: 1
    },
    {
        id: "imported-011",
        title: "El Generador de Código Limpio",
        description: "Escribir funciones siguiendo principios Clean Code.",
        content: `Rol: Senior Developer Mentor.

Objetivo: Escribir una función en [Lenguaje, ej: Python] que realice [Tarea, ej: web scraping].

Contexto: El código será mantenido por juniors, por lo que la legibilidad es prioridad.

Restricciones: Seguir principios PEP8 (o estándar del lenguaje), nombramiento semántico de variables, sin librerías externas pesadas.

Expectativas: Código funcional, docstrings explicativos y manejo de excepciones (try/except).

Tono: Educativo y profesional.`,
        system: "ROCKET",
        category: "CODE",
        tags: ["ROCKET", "CODE", "Clean Code"],
        variables: {},
        isFavorite: false,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        version: 1
    },
    {
        id: "imported-012",
        title: "El Refactorizador SOLID",
        description: "Refactorizar código aplicando principios SOLID.",
        content: `Rol: Code Reviewer Experto.

Objetivo: Refactorizar el siguiente bloque de código "spaghetti" [Pegar Código] aplicando principios SOLID.

Contexto: El código actual es difícil de testear y muy acoplado.

Restricciones: No cambiar la funcionalidad final, solo la estructura interna.

Expectativas: Código refactorizado y explicación punto por punto de qué principio SOLID se aplicó y por qué.

Tono: Crítico constructivo.`,
        system: "ROCKET",
        category: "CODE",
        tags: ["ROCKET", "CODE", "Refactoring", "SOLID"],
        variables: {},
        isFavorite: false,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        version: 1
    },
    {
        id: "imported-013",
        title: "El Creador de Tests Unitarios",
        description: "Escribir casos de prueba unitarios (TDD).",
        content: `Rol: QA Automation Engineer.

Objetivo: Escribir casos de prueba unitarios para la función [Nombre/Código].

Contexto: Estamos adoptando Test Driven Development (TDD) para reducir bugs en producción.

Restricciones: Usar framework [Jest/PyTest/JUnit], cubrir casos borde (edge cases) y caminos felices.

Expectativas: Suite de tests completa con mocks si es necesario.

Tono: Riguroso.`,
        system: "ROCKET",
        category: "CODE",
        tags: ["ROCKET", "CODE", "Testing", "TDD"],
        variables: {},
        isFavorite: false,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        version: 1
    },
    {
        id: "imported-014",
        title: "El Traductor de Lenguajes",
        description: "Traducir script a otro lenguaje optimizado.",
        content: `Rol: Polyglot Programmer.

Objetivo: Traducir este script de [Lenguaje A, ej: Java] a [Lenguaje B, ej: Go].

Contexto: Migración de microservicios para mejorar concurrencia.

Restricciones: Utilizar las características idiomáticas del nuevo lenguaje (ej: Goroutines en Go), no traducción literal línea por línea.

Expectativas: Código optimizado en el nuevo lenguaje y notas sobre diferencias de rendimiento.

Tono: Eficiente.`,
        system: "ROCKET",
        category: "CODE",
        tags: ["ROCKET", "CODE", "Translation", "Migration"],
        variables: {},
        isFavorite: false,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        version: 1
    },
    {
        id: "imported-015",
        title: "El Optimizador de Algoritmos",
        description: "Optimizar complejidad Big O de un algoritmo.",
        content: `Rol: Computer Scientist.

Objetivo: Optimizar el siguiente algoritmo [Código] para reducir su complejidad temporal.

Contexto: El algoritmo actual es O(n^2) y está colapsando con grandes volúmenes de datos.

Restricciones: Buscar soluciones O(n log n) o O(n).

Expectativas: Código optimizado y explicación matemática de la nueva complejidad Big O.

Tono: Académico y matemático.`,
        system: "ROCKET",
        category: "CODE",
        tags: ["ROCKET", "CODE", "Algorithms", "Optimization"],
        variables: {},
        isFavorite: false,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        version: 1
    },
    {
        id: "imported-016",
        title: "Regex Master",
        description: "Crear Expresión Regular para validación.",
        content: `Rol: Dev Tools Expert. Objetivo: Crear Expresión Regular para validar [Patrón].`,
        system: "FRAMEWORK",
        category: "CODE",
        tags: ["FRAMEWORK", "CODE", "Regex"],
        variables: {},
        isFavorite: false,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        version: 1
    },
    {
        id: "imported-017",
        title: "HTML/CSS",
        description: "Crear componente responsive.",
        content: `Rol: Frontend Dev. Objetivo: Crear componente responsive (Flexbox/Grid) para [Elemento].`,
        system: "FRAMEWORK",
        category: "CODE",
        tags: ["FRAMEWORK", "CODE", "Frontend", "CSS"],
        variables: {},
        isFavorite: false,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        version: 1
    },
    {
        id: "imported-018",
        title: "SQL Query",
        description: "Consulta compleja con Joins y Window Functions.",
        content: `Rol: Data Analyst. Objetivo: Escribir consulta compleja con Joins y Window Functions.`,
        system: "FRAMEWORK",
        category: "DATA",
        tags: ["FRAMEWORK", "DATA", "SQL"],
        variables: {},
        isFavorite: false,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        version: 1
    },
    {
        id: "imported-019",
        title: "Bash Scripting",
        description: "Script de automatización para backup.",
        content: `Rol: DevOps. Objetivo: Script de automatización para backup de servidor.`,
        system: "FRAMEWORK",
        category: "CODE",
        tags: ["FRAMEWORK", "CODE", "DevOps", "Bash"],
        variables: {},
        isFavorite: false,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        version: 1
    },
    {
        id: "imported-020",
        title: "Documentación",
        description: "Generar README.md profesional.",
        content: `Rol: Tech Writer. Objetivo: Generar README.md profesional para repo de GitHub.`,
        system: "FRAMEWORK",
        category: "WRITING",
        tags: ["FRAMEWORK", "WRITING", "Documentation"],
        variables: {},
        isFavorite: false,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        version: 1
    }
];
