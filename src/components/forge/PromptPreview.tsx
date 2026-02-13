"use client";

import { generateId } from "@/lib/utils";
import { PromptSystem } from "@/types";
import { SYSTEM_COLORS, SYSTEM_SCHEMAS } from "./system-schemas";
import { FRAMEWORKS } from "@/data/frameworks";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Copy, Save, Sparkles, Wand2, Box, Download } from "lucide-react";
import { toast } from "sonner";
import { usePromptStore } from "@/store/usePromptStore";
import { useState } from "react";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
// import { Textarea } from "@/components/ui/textarea" // For description if needed

export interface PromptPreviewProps {
    system: PromptSystem;
    values: Record<string, string>;
}

export function PromptPreview({ system, values }: PromptPreviewProps) {
    const { addPrompt, addToHistory } = usePromptStore();
    const [saveDialogOpen, setSaveDialogOpen] = useState(false);
    const [title, setTitle] = useState("");
    const [category, setCategory] = useState("WRITING"); // default

    // ... (assemblePrompt code is fine, skipping for brevity in replacement if possible, but I need to be careful with line numbers)
    // Actually, I can just replace the top part and handleCopy part separately or if they are close.
    // They are not very close. I will do it in chunks.

    // Chunk 1: Update hook destructuring
    // Chunk 2: Update handleCopy


    // Logic to assemble the prompt based on system
    const assemblePrompt = () => {
        const fields = SYSTEM_SCHEMAS[system] || [];
        // FRAMEWORK and FREEFORM might have empty schemas but valid custom logic
        if (fields.length === 0 && system !== 'FRAMEWORK' && system !== 'FREEFORM') return "";

        if (system === 'ROCKET') {
            return `You are acting as a ${values.role || '[ROLE]'}.
Your task is to ${values.objective || '[OBJECTIVE]'}.

CONTEXT:
${values.context || '[CONTEXT]'}

KEY CONSTRAINTS:
${values.constraints || '[CONSTRAINTS]'}

FORMAT & EXPECTATIONS:
${values.expectations || '[EXPECTATIONS]'}

TONE:
${values.tone || '[TONE]'}`;
        }

        if (system === 'CO-STAR') {
            return `# CONTEXT
${values.context || '[CONTEXT]'}

# OBJECTIVE
${values.objective || '[OBJECTIVE]'}

# STYLE
${values.style || '[STYLE]'}

# TONE
${values.tone || '[TONE]'}

# AUDIENCE
${values.audience || '[AUDIENCE]'}

# RESPONSE
${values.response || '[RESPONSE]'}`;
        }

        if (system === '7-PILLARS') {
            // Midjourney style prompt
            const parts = [
                values.subject,
                values.environment,
                values.medium,
                values.composition,
                values.lighting,
                values.mood,
                values.tech_specs
            ].filter(Boolean); // removing empty strings

            if (parts.length === 0) return "[Sujeto], [Entorno], [Medio], [Composición], [Iluminación], [Emoción], --[Specs]";
            return parts.join(", ");
        }

        if (system === 'FRAMEWORK') {
            // Find the selected framework
            const fwId = values.frameworkId || FRAMEWORKS[0].id; // Default or saved
            const fw = FRAMEWORKS.find(f => f.id === fwId);

            if (fw) {
                return fw.template(values);
            }
            return "Selecciona un marco de trabajo válido.";
        }

        return Object.entries(values).map(([k, v]) => `${k.toUpperCase()}: ${v}`).join('\n\n');
    };

    const skills = usePromptStore(state => state.skills);

    const getEnhancedPrompt = () => {
        let text = assemblePrompt();

        if (values.connectedSkills) {
            const selectedIds = values.connectedSkills.split(',');
            const activeSkills = skills.filter(s => selectedIds.includes(s.id));

            if (activeSkills.length > 0) {
                const toolsConfig = activeSkills.map(s => ({
                    type: "function",
                    function: {
                        name: s.name,
                        description: s.description,
                        parameters: s.schema.parameters
                    }
                }));

                text += `\n\n--- ULTRA-SKILLS CONFIGURATION ---\n`;
                text += `The following tools are available for this session:\n`;
                text += "```json\n" + JSON.stringify(toolsConfig, null, 2) + "\n```";
            }
        }
        return text;
    };

    const finalPrompt = getEnhancedPrompt();

    const handleCopy = () => {
        navigator.clipboard.writeText(finalPrompt);
        toast.success("Prompt copiado al portapapeles");

        addToHistory({
            id: generateId(),
            title: values.objective ? values.objective.substring(0, 50) + (values.objective.length > 50 ? "..." : "") : `${system} Draft`,
            description: "Generado en La Forja",
            system,
            category: "OTHER",
            content: finalPrompt,
            variables: values,
            tags: ["History"],
            isFavorite: false,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
            version: 1,
            difficulty: "INTERMEDIATE",
            tool: "ANY"
        });
    };

    const handleSave = () => {
        if (!title.trim()) {
            toast.error("Por favor añade un título");
            return;
        }

        addPrompt({
            title,
            description: `Generado con sistema ${system}`,
            system,
            category: category as any, // Simple casting for now
            content: finalPrompt,
            variables: values,
            tags: [system, "Generado"],
            isFavorite: false,
        });

        toast.success("Prompt guardado en La Bóveda");
        setSaveDialogOpen(false);
        setTitle("");
    };

    const handleExportAgent = () => {
        const agentBundle = {
            name: title || "New Agent",
            description: "Generated with Nexus Prompt Studio",
            system_prompt: finalPrompt,
            tools: values.connectedSkills ? skills.filter(s => values.connectedSkills.split(',').includes(s.id)).map(s => ({
                name: s.name,
                description: s.description,
                parameters: s.schema.parameters
            })) : [],
            metadata: {
                system,
                createdAt: new Date().toISOString()
            }
        };

        const blob = new Blob([JSON.stringify(agentBundle, null, 2)], { type: "application/json" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `agent-${(title || 'config').replace(/\s+/g, '-').toLowerCase()}.json`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        toast.success("Agent Bundle exportado (JSON)");
    };

    return (
        <Card className="h-full border-muted/60 flex flex-col bg-muted/10">
            <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    <Sparkles className={`h-5 w-5 ${SYSTEM_COLORS[system]}`} />
                    Vista Previa
                </CardTitle>
                <CardDescription className="flex justify-between items-center">
                    <span>Tu prompt se ensambla en tiempo real aquí.</span>
                    {values.connectedSkills && values.connectedSkills.length > 0 && (
                        <span className="flex items-center gap-1 text-xs text-orange-600 bg-orange-100 px-2 py-0.5 rounded-full">
                            <Box className="h-3 w-3" />
                            {values.connectedSkills.split(',').length} Skills Activas
                        </span>
                    )}
                </CardDescription>
            </CardHeader>

            <CardContent className="flex-1 overflow-y-auto">
                <div className="bg-muted p-4 rounded-lg font-mono text-sm whitespace-pre-wrap min-h-[300px] border shadow-inner">
                    {finalPrompt}
                </div>
            </CardContent>

            <CardFooter className="flex gap-2 justify-end border-t pt-4">
                <Button variant="outline" size="sm" onClick={handleCopy}>
                    <Copy className="h-4 w-4 mr-2" />
                    Copiar
                </Button>

                <Dialog open={saveDialogOpen} onOpenChange={setSaveDialogOpen}>
                    <DialogTrigger asChild>
                        <Button variant="secondary" size="sm">
                            <Save className="h-4 w-4 mr-2" />
                            Guardar
                        </Button>
                    </DialogTrigger>
                    <DialogContent className="bg-background text-foreground border-border">
                        <DialogHeader>
                            <DialogTitle className="text-foreground">Guardar en La Bóveda</DialogTitle>
                            <DialogDescription className="text-muted-foreground">
                                Guarda este prompt para reutilizarlo más tarde.
                            </DialogDescription>
                        </DialogHeader>
                        <div className="grid gap-4 py-4">
                            <div className="grid grid-cols-4 items-center gap-4">
                                <Label htmlFor="title" className="text-right">
                                    Título
                                </Label>
                                <Input
                                    id="title"
                                    value={title}
                                    onChange={(e) => setTitle(e.target.value)}
                                    className="col-span-3"
                                    placeholder="Ej: Marketing Plan Q3"
                                />
                            </div>
                            {/* Could add category selector here */}
                        </div>
                        <DialogFooter>
                            <Button onClick={handleSave}>Guardar Prompt</Button>
                        </DialogFooter>
                    </DialogContent>
                </Dialog>

                <Button variant="outline" size="sm" onClick={handleExportAgent}>
                    <Download className="h-4 w-4 mr-2" />
                    Exportar Agente
                </Button>
                <Button size="sm" className="bg-primary hover:bg-primary/90 text-primary-foreground">
                    <Wand2 className="h-4 w-4 mr-2" />
                    Probar en IA
                </Button>
            </CardFooter>
        </Card>
    );
}
