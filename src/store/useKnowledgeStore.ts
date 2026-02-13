import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { KnowledgeDocument, SearchResult } from '@/types';

interface KnowledgeState {
    documents: KnowledgeDocument[];
    addDocument: (doc: KnowledgeDocument) => void;
    removeDocument: (id: string) => void;
    searchDocuments: (query: string) => SearchResult[];
}

export const useKnowledgeStore = create<KnowledgeState>()(
    persist(
        (set, get) => ({
            documents: [],

            addDocument: (doc) => set((state) => ({
                documents: [doc, ...state.documents]
            })),

            removeDocument: (id) => set((state) => ({
                documents: state.documents.filter((d) => d.id !== id)
            })),

            searchDocuments: (query) => {
                const { documents } = get();
                if (!query.trim()) return [];

                const lowerQuery = query.toLowerCase();

                return documents
                    .map(doc => {
                        const contentLower = doc.content.toLowerCase();
                        const nameLower = doc.name.toLowerCase();
                        let score = 0;

                        if (nameLower.includes(lowerQuery)) score += 10;
                        if (contentLower.includes(lowerQuery)) score += (contentLower.match(new RegExp(lowerQuery, 'g')) || []).length;

                        return {
                            documentId: doc.id,
                            contentSnippet: doc.content.substring(0, 100) + "...", // Simplified snippet
                            score
                        };
                    })
                    .filter(result => result.score > 0)
                    .sort((a, b) => b.score - a.score);
            }
        }),
        {
            name: 'nexus-knowledge-storage',
        }
    )
);
