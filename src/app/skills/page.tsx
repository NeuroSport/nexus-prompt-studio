"use client";

import { useState } from "react";
import { usePromptStore } from "@/store/usePromptStore";
import { generateId } from "@/lib/utils";
import { Skill, MCPSchema } from "@/types";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Plus, Trash2, Save, Code, Eye, Box } from "lucide-react";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";

export default function SkillStudioPage() {
    const { skills, addSkill, deleteSkill } = usePromptStore();
    const [isEditing, setIsEditing] = useState(false);

    // Form State
    const [name, setName] = useState("");
    const [description, setDescription] = useState("");
    const [jsonSchema, setJsonSchema] = useState<string>(JSON.stringify({
        name: "my_tool",
        description: "Description of what the tool does",
        parameters: {
            type: "object",
            properties: {
                arg1: { type: "string", description: "Argument description" }
            },
            required: ["arg1"]
        }
    }, null, 2));

    const handleCreate = () => {
        try {
            const parsedSchema = JSON.parse(jsonSchema);
            if (!name.trim()) return toast.error("El nombre es requerido");

            addSkill({
                name,
                description,
                schema: parsedSchema as MCPSchema,
            });

            toast.success("Skill creada correctamente");
            resetForm();
        } catch (e) {
            toast.error("JSON Schema inválido: " + (e as Error).message);
        }
    };

    const resetForm = () => {
        setName("");
        setDescription("");
        setJsonSchema(JSON.stringify({
            name: "my_tool",
            description: "Description",
            parameters: { type: "object", properties: {}, required: [] }
        }, null, 2));
        setIsEditing(false);
    };

    return (
        <div className="h-full flex flex-col space-y-6 overflow-hidden">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight bg-gradient-to-r from-orange-500 to-red-600 bg-clip-text text-transparent">
                        Skill Studio
                    </h1>
                    <p className="text-muted-foreground">
                        Define herramientas (MCP) que tus prompts podrán invocar.
                    </p>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 h-full overflow-hidden">
                {/* List Column */}
                <Card className="col-span-1 flex flex-col h-full bg-muted/10 border-muted">
                    <CardHeader className="pb-3">
                        <CardTitle className="text-lg">Tus Skills</CardTitle>
                        <CardDescription>{skills.length} herramientas disponibles</CardDescription>
                    </CardHeader>
                    <CardContent className="flex-1 overflow-y-auto space-y-3">
                        {skills.map(skill => (
                            <div key={skill.id} className="group flex items-start justify-between p-3 rounded-lg border bg-card hover:border-primary/50 transition-all cursor-pointer">
                                <div className="space-y-1 overflow-hidden">
                                    <div className="flex items-center gap-2">
                                        <Box className="h-4 w-4 text-orange-500" />
                                        <h4 className="font-semibold text-sm truncate">{skill.name}</h4>
                                    </div>
                                    <p className="text-xs text-muted-foreground line-clamp-2">{skill.description}</p>
                                </div>
                                <Button
                                    variant="ghost"
                                    size="icon"
                                    className="h-6 w-6 opacity-0 group-hover:opacity-100 text-destructive"
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        if (confirm("¿Borrar esta skill?")) deleteSkill(skill.id);
                                    }}
                                >
                                    <Trash2 className="h-3 w-3" />
                                </Button>
                            </div>
                        ))}
                        {skills.length === 0 && (
                            <div className="text-center py-10 text-muted-foreground text-sm">
                                No hay skills creadas.
                            </div>
                        )}
                    </CardContent>
                </Card>

                {/* Editor Column */}
                <Card className="col-span-1 md:col-span-2 flex flex-col h-full border-orange-200 dark:border-orange-900/30">
                    <CardHeader className="border-b bg-muted/5 pb-4">
                        <div className="flex justify-between items-center">
                            <CardTitle className="flex items-center gap-2">
                                <Code className="h-5 w-5 text-orange-500" />
                                Editor de Definición
                            </CardTitle>
                            <Button onClick={handleCreate} disabled={!name}>
                                <Save className="h-4 w-4 mr-2" />
                                Guardar Skill
                            </Button>
                        </div>
                    </CardHeader>

                    <CardContent className="flex-1 overflow-y-auto p-0">
                        <div className="flex flex-col h-full">
                            <div className="p-6 space-y-4 border-b">
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                        <Label>Nombre (ID interno)</Label>
                                        <Input
                                            placeholder="ej: google_search"
                                            value={name}
                                            onChange={e => setName(e.target.value)}
                                            className="font-mono"
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <Label>Descripción humana</Label>
                                        <Input
                                            placeholder="Busca información en Google..."
                                            value={description}
                                            onChange={e => setDescription(e.target.value)}
                                        />
                                    </div>
                                </div>
                            </div>

                            <Tabs defaultValue="json" className="flex-1 flex flex-col">
                                <div className="px-6 py-2 border-b flex justify-between items-center bg-muted/5">
                                    <TabsList className="h-8">
                                        <TabsTrigger value="json" className="text-xs"><Code className="h-3 w-3 mr-1" /> JSON Schema</TabsTrigger>
                                        <TabsTrigger value="preview" className="text-xs"><Eye className="h-3 w-3 mr-1" /> Preview</TabsTrigger>
                                    </TabsList>
                                    <Badge variant="outline" className="text-[10px] font-mono">MCP Protocol v1.0</Badge>
                                </div>
                                <TabsContent value="json" className="flex-1 p-0 m-0 relative">
                                    <Textarea
                                        className="h-full w-full resize-none rounded-none border-0 font-mono text-sm p-6 focus-visible:ring-0"
                                        value={jsonSchema}
                                        onChange={e => setJsonSchema(e.target.value)}
                                        spellCheck={false}
                                    />
                                </TabsContent>
                                <TabsContent value="preview" className="flex-1 p-6 bg-muted/10">
                                    <div className="prose dark:prose-invert max-w-none text-sm">
                                        <p className="text-muted-foreground italic">
                                            Así es como el modelo verá tu herramienta:
                                        </p>
                                        <pre className="mt-4 p-4 rounded-lg bg-card border shadow-sm overflow-x-auto">
                                            {`// Tool Definition
{
  "name": "${name || 'untitled'}",
  "description": "${description || 'No description'}",
  "input_schema": ${jsonSchema}
}`}
                                        </pre>
                                    </div>
                                </TabsContent>
                            </Tabs>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
