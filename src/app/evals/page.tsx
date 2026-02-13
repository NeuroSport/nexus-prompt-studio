"use client";

import React, { useState } from 'react';
import { usePromptStore } from '@/store/usePromptStore';
import { useEvaluationStore } from '@/store/useEvaluationStore';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input'; // Assuming Input exists
import { Label } from '@/components/ui/label';
import { Scale, Trophy, Swords, Send } from 'lucide-react';
import { toast } from 'sonner';

export default function EvalsPage() {
    const prompts = usePromptStore(state => state.prompts);
    const addMatch = useEvaluationStore(state => state.addMatch);

    const [promptA, setPromptA] = useState<string>("");
    const [promptB, setPromptB] = useState<string>("");

    // Simulation state
    const [outputA, setOutputA] = useState("");
    const [outputB, setOutputB] = useState("");
    const [isSimulating, setIsSimulating] = useState(false);

    // Scoring
    const [winner, setWinner] = useState<'A' | 'B' | 'TIE' | null>(null);
    const [scores, setScores] = useState({ accuracy: 3, creativity: 3, clarity: 3 });

    const simulateExecution = () => {
        if (!promptA || !promptB) return;
        setIsSimulating(true);

        // Mock simulation
        setTimeout(() => {
            const pA = prompts.find(p => p.id === promptA);
            const pB = prompts.find(p => p.id === promptB);

            setOutputA(`[Simulación Modelo A]\nRespuesta generada basada en: ${pA?.title}\n\nAquí hay un ejemplo de salida creativa y estructurada siguiendo sus instrucciones...`);
            setOutputB(`[Simulación Modelo B]\nRespuesta alternativa para: ${pB?.title}\n\nObservamos un enfoque más conciso y directo en esta variación...`);
            setIsSimulating(false);
        }, 1500);
    };

    const saveEvaluation = () => {
        if (!promptA || !promptB || !outputA) return;

        addMatch({
            id: Math.random().toString(36),
            date: new Date().toISOString(),
            promptAId: promptA,
            promptBId: promptB,
            outputA,
            outputB,
            variableValues: {},
            winner,
            criteriaScores: scores
        });

        toast.success("Evaluación guardada en el historial");
        // Reset
        setOutputA("");
        setOutputB("");
        setWinner(null);
    };

    return (
        <div className="h-full flex flex-col p-6 space-y-6">
            <header>
                <h1 className="text-3xl font-bold flex items-center gap-2">
                    <Swords className="h-8 w-8 text-orange-500" />
                    Arena de Evaluación
                </h1>
                <p className="text-muted-foreground mt-2">
                    Compara dos prompts (A/B Testing), simula sus salidas y decide cuál funciona mejor.
                </p>
            </header>

            <div className="grid grid-cols-2 gap-6 flex-1">
                {/* Contender A */}
                <Card className="p-4 flex flex-col space-y-4 border-2 border-transparent hover:border-blue-500 transition-colors">
                    <div className="flex items-center justify-between">
                        <span className="font-bold text-lg text-blue-600">Modelo A</span>
                        <Select value={promptA} onValueChange={setPromptA}>
                            <SelectTrigger className="w-[200px]">
                                <SelectValue placeholder="Seleccionar Prompt A" />
                            </SelectTrigger>
                            <SelectContent>
                                {prompts.map(p => (
                                    <SelectItem key={p.id} value={p.id}>{p.title}</SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>
                    <div className="flex-1 bg-muted/20 rounded p-4 font-mono text-sm overflow-y-auto border text-foreground">
                        {outputA || <span className="text-muted-foreground italic">Esperando simulación...</span>}
                    </div>
                    <Button
                        variant={winner === 'A' ? "default" : "outline"}
                        className={winner === 'A' ? "bg-blue-600 hover:bg-blue-700" : ""}
                        onClick={() => setWinner('A')}
                        disabled={!outputA}
                    >
                        {winner === 'A' ? <Trophy className="mr-2 h-4 w-4" /> : null}
                        Ganador A
                    </Button>
                </Card>

                {/* Contender B */}
                <Card className="p-4 flex flex-col space-y-4 border-2 border-transparent hover:border-red-500 transition-colors">
                    <div className="flex items-center justify-between">
                        <span className="font-bold text-lg text-red-600">Modelo B</span>
                        <Select value={promptB} onValueChange={setPromptB}>
                            <SelectTrigger className="w-[200px]">
                                <SelectValue placeholder="Seleccionar Prompt B" />
                            </SelectTrigger>
                            <SelectContent>
                                {prompts.filter(p => p.id !== promptA).map(p => (
                                    <SelectItem key={p.id} value={p.id}>{p.title}</SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>
                    <div className="flex-1 bg-slate-50 dark:bg-slate-900 rounded p-4 font-mono text-sm overflow-y-auto border">
                        {outputB || <span className="text-muted-foreground italic">Esperando simulación...</span>}
                    </div>
                    <Button
                        variant={winner === 'B' ? "default" : "outline"}
                        className={winner === 'B' ? "bg-red-600 hover:bg-red-700" : ""}
                        onClick={() => setWinner('B')}
                        disabled={!outputB}
                    >
                        {winner === 'B' ? <Trophy className="mr-2 h-4 w-4" /> : null}
                        Ganador B
                    </Button>
                </Card>
            </div>

            {/* Controls */}
            <Card className="p-4 flex items-center justify-between bg-slate-50 dark:bg-slate-900/50">
                <div className="flex items-center gap-4">
                    <Button size="lg" onClick={simulateExecution} disabled={!promptA || !promptB || isSimulating}>
                        <Send className="mr-2 h-4 w-4" />
                        {isSimulating ? 'Simulando...' : 'Ejecutar Comparación'}
                    </Button>
                    <div className="h-8 w-px bg-border" />
                    <div className="flex gap-4 text-sm">
                        <div className="flex flex-col">
                            <label className="text-xs text-muted-foreground">Precisión (1-5)</label>
                            <input
                                type="number" min="1" max="5"
                                className="w-16 p-1 border rounded bg-background"
                                value={scores.accuracy}
                                onChange={e => setScores({ ...scores, accuracy: parseInt(e.target.value) })}
                            />
                        </div>
                        <div className="flex flex-col">
                            <label className="text-xs text-muted-foreground">Creatividad (1-5)</label>
                            <input
                                type="number" min="1" max="5"
                                className="w-16 p-1 border rounded bg-background"
                                value={scores.creativity}
                                onChange={e => setScores({ ...scores, creativity: parseInt(e.target.value) })}
                            />
                        </div>
                        <div className="flex flex-col">
                            <label className="text-xs text-muted-foreground">Claridad (1-5)</label>
                            <input
                                type="number" min="1" max="5"
                                className="w-16 p-1 border rounded bg-background"
                                value={scores.clarity}
                                onChange={e => setScores({ ...scores, clarity: parseInt(e.target.value) })}
                            />
                        </div>
                    </div>
                </div>

                <div className="flex items-center gap-2">
                    <Button variant="ghost" onClick={() => setWinner('TIE')} disabled={!outputA}>
                        Declarar Empate
                    </Button>
                    <Button onClick={saveEvaluation} disabled={!winner}>
                        <Scale className="mr-2 h-4 w-4" />
                        Guardar Evaluación
                    </Button>
                </div>
            </Card>
        </div>
    );
}
