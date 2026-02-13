import { PromptSystem } from "@/types";
import { User, Target, Globe, AlertTriangle, ListChecks, MessageSquare, Mic, PenTool, Users, Image as ImageIcon, Send, Palette, Layers, Zap, Lightbulb, Camera, Smile } from "lucide-react";

export interface SystemField {
    id: string;
    label: string;
    placeholder: string;
    type: 'text' | 'textarea' | 'select';
    options?: string[]; // For select type
    tooltip: string; // Helpful description
    icon?: React.ElementType; // Lucide Icon Component
}

export const SYSTEM_SCHEMAS: Record<PromptSystem, SystemField[]> = {
    ROCKET: [
        {
            id: "role",
            label: "Role (Rol)",
            placeholder: "Ej: Experto en Marketing Digital Senior",
            type: "text",
            tooltip: "¿Quién es la IA? Define su expertise y perspectiva.",
            icon: User
        },
        {
            id: "objective",
            label: "Objective (Objetivo)",
            placeholder: "Ej: Crear un calendario de contenidos para Instagram",
            type: "textarea",
            tooltip: "¿Qué debe lograr la IA exactamente?",
            icon: Target
        },
        {
            id: "context",
            label: "Context (Contexto)",
            placeholder: "Ej: Para una marca de ropa sostenible lanzando nueva colección...",
            type: "textarea",
            tooltip: "Información de fondo relevante para la tarea.",
            icon: Globe
        },
        {
            id: "constraints",
            label: "Key Constraints (Restricciones)",
            placeholder: "Ej: No usar emojis, tono formal, máximo 200 palabras",
            type: "textarea",
            tooltip: "Reglas que la IA DEBE seguir.",
            icon: AlertTriangle
        },
        {
            id: "expectations",
            label: "Expectations (Expectativas)",
            placeholder: "Ej: Tabla con columnas: Día, Tema, Caption",
            type: "text",
            tooltip: "Formato de salida deseado (código, tabla, lista).",
            icon: ListChecks
        },
        {
            id: "tone",
            label: "Tone (Tono)",
            placeholder: "Ej: Profesional, Entusiasta, Minimalista",
            type: "text", // Could be select but text is more flexible
            tooltip: "Estilo de comunicación.",
            icon: MessageSquare
        },
    ],
    "CO-STAR": [
        {
            id: "context",
            label: "Context (Contexto)",
            placeholder: "Ej: Soy gerente de proyecto y tenemos un retraso...",
            type: "textarea",
            tooltip: "Situación actual y antecedentes.",
            icon: Globe
        },
        {
            id: "objective",
            label: "Objective (Objetivo)",
            placeholder: "Ej: Redactar un correo informando al cliente sin causar pánico",
            type: "textarea",
            tooltip: "Meta final de la comunicación.",
            icon: Target
        },
        {
            id: "style",
            label: "Style (Estilo)",
            placeholder: "Ej: Corporativo, Empático, Directo",
            type: "text",
            tooltip: "Estilo de escritura (ej. Académico, Persuasivo).",
            icon: PenTool
        },
        {
            id: "tone",
            label: "Tone (Tono)",
            placeholder: "Ej: Tranquilizador pero firme",
            type: "text",
            tooltip: "Emoción que transmite el mensaje.",
            icon: MessageSquare
        },
        {
            id: "audience",
            label: "Audience (Audiencia)",
            placeholder: "Ej: Cliente corporativo importante (CTO)",
            type: "text",
            tooltip: "¿Quién leerá esto?",
            icon: Users
        },
        {
            id: "response",
            label: "Response (Respuesta)",
            placeholder: "Ej: Email breve, máximo 3 párrafos",
            type: "text",
            tooltip: "Formato y longitud de la respuesta.",
            icon: Send
        },
    ],
    "7-PILLARS": [
        {
            id: "subject",
            label: "Sujeto y Acción",
            placeholder: "Ej: Un gato samurai meditando bajo un árbol de cerezo",
            type: "textarea",
            tooltip: "El núcleo de la imagen. ¿Qué está pasando?",
            icon: User
        },
        {
            id: "environment",
            label: "Entorno y Contexto",
            placeholder: "Ej: Templo antiguo en una montaña flotante, atardecer",
            type: "text",
            tooltip: "El escenario donde ocurre la acción.",
            icon: Globe
        },
        {
            id: "medium",
            label: "Medio y Estilo",
            placeholder: "Ej: Pintura al óleo estilo Ghibli, 3D render",
            type: "text",
            tooltip: "Técnica artística (Foto, Ilustración, 3D).",
            icon: Palette
        },
        {
            id: "composition",
            label: "Composición",
            placeholder: "Ej: Plano medio, Regla de tercios, Perspectiva forzada",
            type: "text",
            tooltip: "Cómo se encuadra la imagen.",
            icon: Layers
        },
        {
            id: "lighting",
            label: "Iluminación y Color",
            placeholder: "Ej: Iluminación volumétrica, Paleta pastel, Golden Hour",
            type: "text",
            tooltip: "Atmósfera lumínica y cromática.",
            icon: Zap
        },
        {
            id: "tech_specs",
            label: "Detalles Técnicos",
            placeholder: "Ej: 8k, Unreal Engine 5, ISO 100, f/1.8",
            type: "text",
            tooltip: "Parámetros técnicos (cámara, motor de render).",
            icon: Camera
        },
        {
            id: "mood",
            label: "Emoción y Narrativa",
            placeholder: "Ej: Paz, Nostalgia, Épico, Cibperpunk",
            type: "text",
            tooltip: "Sensación que transmite la imagen.",
            icon: Smile
        },
    ],
    CLEAR: [],
    FREEFORM: [],
    FRAMEWORK: []
};

export const SYSTEM_COLORS: Record<PromptSystem, string> = {
    ROCKET: "text-orange-500",
    "CO-STAR": "text-purple-500",
    "7-PILLARS": "text-cyan-500",
    CLEAR: "text-green-500",
    FREEFORM: "text-gray-400",
    FRAMEWORK: "text-indigo-500",
};

export const SYSTEM_DESCRIPTIONS: Record<PromptSystem, string> = {
    ROCKET: "Ideal para tareas rápidas y cotidianas. Maximiza la agilidad.",
    "CO-STAR": "Estrategia de negocio y comunicaciones efectivas.",
    "7-PILLARS": "El estándar de oro para generación de imágenes (Midjourney/DALL-E).",
    CLEAR: "Refinamiento y limpieza de prompts complejos.",
    FREEFORM: "Escritura libre sin estructura predefinida.",
    FRAMEWORK: "Aplica metodologías probadas (Blue Ocean, StoryBrand, etc.) para resultados profesionales."
};
