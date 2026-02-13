import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Prompt, PromptFilter, PromptSystem, Collection, Skill } from '@/types';
import { generateId } from '@/lib/utils';

import { INITIAL_PROMPTS } from '@/data/prompts-seed';

interface PromptState {
    prompts: Prompt[];
    collections: Collection[];
    skills: Skill[]; // Phase 8
    history: Prompt[];
    filter: PromptFilter;
    // Actions
    addPrompt: (prompt: Omit<Prompt, 'id' | 'createdAt' | 'updatedAt' | 'version'>) => void;
    updatePrompt: (id: string, prompt: Partial<Prompt>) => void;
    deletePrompt: (id: string) => void;
    toggleFavorite: (id: string) => void;

    // Collection Actions
    createCollection: (name: string, color?: string, icon?: string) => void;
    deleteCollection: (id: string) => void;
    updateCollection: (id: string, data: Partial<Collection>) => void;

    // History Actions
    addToHistory: (prompt: Prompt) => void;
    clearHistory: () => void;

    setFilter: (filter: Partial<PromptFilter>) => void;
    getFilteredPrompts: () => Prompt[];

    // Skills (Phase 8)
    addSkill: (skill: Omit<Skill, "id" | "createdAt">) => void;
    updateSkill: (id: string, data: Partial<Skill>) => void;
    deleteSkill: (id: string) => void;
}

export const usePromptStore = create<PromptState>()(
    persist(
        (set, get) => ({
            prompts: INITIAL_PROMPTS,
            collections: [],
            skills: [], // Phase 8
            history: [],
            filter: {
                search: '',
                system: 'ALL',
                category: 'ALL',
                difficulty: 'ALL',
                tool: 'ALL',
                collectionId: 'ALL',
                onlyFavorites: false,
            },
            addPrompt: (newPrompt) => {
                const prompt: Prompt = {
                    ...newPrompt,
                    id: generateId(),
                    createdAt: new Date().toISOString(),
                    updatedAt: new Date().toISOString(),
                    version: 1,
                };
                set((state) => ({ prompts: [prompt, ...state.prompts] }));
            },
            updatePrompt: (id, updatedFields) => {
                set((state) => ({
                    prompts: state.prompts.map((p) =>
                        p.id === id
                            ? { ...p, ...updatedFields, updatedAt: new Date().toISOString(), version: p.version + 1 }
                            : p
                    ),
                }));
            },
            deletePrompt: (id) => {
                set((state) => ({ prompts: state.prompts.filter((p) => p.id !== id) }));
            },
            toggleFavorite: (id) => {
                set((state) => ({
                    prompts: state.prompts.map((p) =>
                        p.id === id ? { ...p, isFavorite: !p.isFavorite } : p
                    ),
                }));
            },

            // --- Collections ---
            createCollection: (name, color = "bg-blue-500", icon = "folder") => {
                const newCollection: Collection = {
                    id: generateId(),
                    name,
                    color,
                    icon,
                    createdAt: new Date().toISOString()
                };
                set((state) => ({ collections: [...state.collections, newCollection] }));
            },
            deleteCollection: (id) => {
                set((state) => ({
                    collections: state.collections.filter(c => c.id !== id),
                    // Remove collectionId from prompts that were in this collection
                    prompts: state.prompts.map(p => p.collectionId === id ? { ...p, collectionId: undefined } : p)
                }));
            },
            updateCollection: (id, data) => {
                set((state) => ({
                    collections: state.collections.map(c => c.id === id ? { ...c, ...data } : c)
                }));
            },

            // --- Skills (Phase 8) ---
            addSkill: (skillData) => {
                const newSkill: Skill = {
                    ...skillData,
                    id: generateId(),
                    createdAt: new Date().toISOString()
                };
                set((state) => ({ skills: [...state.skills, newSkill] }));
            },
            updateSkill: (id, data) => {
                set((state) => ({
                    skills: state.skills.map(s => s.id === id ? { ...s, ...data } : s)
                }));
            },
            deleteSkill: (id) => {
                set((state) => ({
                    skills: state.skills.filter(s => s.id !== id),
                    // Remove from prompts
                    prompts: state.prompts.map(p => ({
                        ...p,
                        connectedSkills: p.connectedSkills?.filter(sId => sId !== id)
                    }))
                }));
            },

            // --- History ---
            addToHistory: (prompt) => {
                set((state) => {
                    const newHistory = [prompt, ...state.history].slice(0, 50); // Keep last 50
                    return { history: newHistory };
                });
            },
            clearHistory: () => set({ history: [] }),

            setFilter: (newFilter) => {
                set((state) => ({ filter: { ...state.filter, ...newFilter } }));
            },
            getFilteredPrompts: () => {
                const { prompts, filter } = get();
                return prompts.filter((prompt) => {
                    const matchesSearch =
                        prompt.title.toLowerCase().includes(filter.search.toLowerCase()) ||
                        prompt.content.toLowerCase().includes(filter.search.toLowerCase());
                    const matchesSystem =
                        filter.system === 'ALL' || prompt.system === filter.system;
                    const matchesCategory =
                        filter.category === 'ALL' || prompt.category === filter.category;
                    const matchesDifficulty =
                        filter.difficulty === 'ALL' || prompt.difficulty === filter.difficulty;
                    const matchesTool =
                        filter.tool === 'ALL' || prompt.tool === filter.tool;
                    const matchesCollection =
                        !filter.collectionId || filter.collectionId === 'ALL' || prompt.collectionId === filter.collectionId;
                    const matchesFavorite = !filter.onlyFavorites || prompt.isFavorite;

                    return matchesSearch && matchesSystem && matchesCategory && matchesDifficulty && matchesTool && matchesCollection && matchesFavorite;
                });
            },
        }),
        {
            name: 'nexus-prompt-vault', // unique name for localStorage key
            partialize: (state) => ({
                prompts: state.prompts,
                collections: state.collections,
                history: state.history,
                skills: state.skills, // Phase 8
            }),
        }
    )
);
