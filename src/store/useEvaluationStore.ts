import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { EvaluationMatch } from '@/types';

interface EvaluationState {
    matches: EvaluationMatch[];
    addMatch: (match: EvaluationMatch) => void;
    deleteMatch: (id: string) => void;
    getAverageScores: (promptId: string) => { accuracy: number; creativity: number; clarity: number; count: number } | null;
}

export const useEvaluationStore = create<EvaluationState>()(
    persist(
        (set, get) => ({
            matches: [],

            addMatch: (match) => set((state) => ({
                matches: [match, ...state.matches]
            })),

            deleteMatch: (id) => set((state) => ({
                matches: state.matches.filter((m) => m.id !== id)
            })),

            getAverageScores: (promptId) => {
                const { matches } = get();
                // Filter matches where this prompt was A or B
                const relevant = matches.filter(m => m.promptAId === promptId || m.promptBId === promptId);

                if (relevant.length === 0) return null;

                const totals = relevant.reduce((acc, m) => ({
                    accuracy: acc.accuracy + m.criteriaScores.accuracy,
                    creativity: acc.creativity + m.criteriaScores.creativity,
                    clarity: acc.clarity + m.criteriaScores.clarity
                }), { accuracy: 0, creativity: 0, clarity: 0 });

                return {
                    accuracy: totals.accuracy / relevant.length,
                    creativity: totals.creativity / relevant.length,
                    clarity: totals.clarity / relevant.length,
                    count: relevant.length
                };
            }
        }),
        {
            name: 'nexus-evaluation-storage',
        }
    )
);
