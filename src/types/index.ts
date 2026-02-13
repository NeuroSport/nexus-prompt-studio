export type PromptSystem = 'ROCKET' | 'CO-STAR' | '7-PILLARS' | 'CLEAR' | 'FREEFORM' | 'FRAMEWORK';

export type PromptCategory = 'CODE' | 'VISUAL' | 'WRITING' | 'STRATEGY' | 'DATA' | 'MARKETING' | 'PRODUCTIVITY' | 'INNOVATION' | 'MINDSET' | 'OTHER';

export interface Collection {
    id: string;
    name: string;
    description?: string;
    color?: string; // Hex code or tailwind class
    icon?: string; // Lucide icon name
    createdAt: string;
}

export interface Prompt {
    id: string;
    title: string;
    description: string;
    system: PromptSystem;
    category: PromptCategory;
    content: string; // El prompt final ensamblado
    variables: Record<string, string>; // Los campos individuales (ej: { role: "Experto", tone: "Serio" })
    tags: string[];
    isFavorite: boolean;
    collectionId?: string; // ID de la colección a la que pertenece
    connectedSkills?: string[]; // Phase 8: Array of Skill IDs
    difficulty?: 'BEGINNER' | 'INTERMEDIATE' | 'EXPERT';
    tool?: 'CHATGPT' | 'MIDJOURNEY' | 'CLAUDE' | 'ANY';
    createdAt: string; // ISO Date
    updatedAt: string; // ISO Date
    version: number;
}

export type PromptFilter = {
    search: string;
    system: PromptSystem | 'ALL';
    category: PromptCategory | 'ALL';
    difficulty: 'ALL' | 'BEGINNER' | 'INTERMEDIATE' | 'EXPERT';
    tool: 'ALL' | 'CHATGPT' | 'MIDJOURNEY' | 'CLAUDE' | 'ANY';
    collectionId?: string | 'ALL';
    onlyFavorites: boolean;
}

// Phase 8: MCP & Skills
export interface MVPParameter {
    type: string;
    description?: string;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    items?: any; // For arrays
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    properties?: any; // For objects
    required?: string[];
}

export interface MCPSchema {
    name: string;
    description: string;
    parameters: {
        type: "object";
        properties: Record<string, MVPParameter>;
        required?: string[];
    };
}

export interface Skill {
    id: string;
    name: string;
    description: string;
    schema: MCPSchema; // The actual JSON for the LLM
    code?: string; // Optional: Reference to implementation code
    apiEndpoint?: string; // Optional: Real endpoint
    createdAt: string;
}

// Phase 11: RAG Lite
export interface KnowledgeDocument {
    id: string;
    name: string;
    type: 'pdf' | 'txt' | 'md' | 'other';
    content: string; // Simulated extracted text
    size: number;
    uploadDate: string;
    tags?: string[];
}

export interface SearchResult {
    documentId: string;
    contentSnippet: string;
    score: number; // Simulated relevance
}

// Phase 12: Evals
export interface EvaluationMatch {
    id: string;
    date: string;
    promptAId: string;
    promptBId: string;
    outputA: string;
    outputB: string;
    variableValues: Record<string, string>;
    winner: 'A' | 'B' | 'TIE' | null;
    criteriaScores: {
        accuracy: number; // 1-5
        creativity: number;
        clarity: number;
    };
    notes?: string;
}
