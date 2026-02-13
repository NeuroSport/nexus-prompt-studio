"use client";

import { usePromptStore } from "@/store/usePromptStore";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Copy, Trash2, Clock, ArrowRight } from "lucide-react";
import { toast } from "sonner";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { SYSTEM_COLORS } from "@/components/forge/system-schemas";

export default function HistoryPage() {
    const history = usePromptStore(state => state.history);
    const clearHistory = usePromptStore(state => state.clearHistory);

    const handleCopy = (content: string) => {
        navigator.clipboard.writeText(content);
        toast.success("Copiado al portapapeles");
    };

    return (
        <div className="h-full flex flex-col space-y-6">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Historial</h1>
                    <p className="text-muted-foreground">
                        Tus últimos {history.length} prompts generados.
                    </p>
                </div>
                {history.length > 0 && (
                    <Button
                        variant="destructive"
                        size="sm"
                        onClick={() => {
                            if (confirm("¿Borrar todo el historial?")) {
                                clearHistory();
                                toast.success("Historial borrado");
                            }
                        }}
                    >
                        <Trash2 className="h-4 w-4 mr-2" />
                        Limpiar Historial
                    </Button>
                )}
            </div>

            {history.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-[50vh] text-center space-y-4">
                    <div className="p-4 rounded-full bg-muted">
                        <Clock className="h-8 w-8 text-muted-foreground" />
                    </div>
                    <div className="space-y-1">
                        <h3 className="text-xl font-semibold">Sin historial reciente</h3>
                        <p className="text-muted-foreground max-w-sm">
                            Los prompts que generes en La Forja aparecerán aquí automáticamente.
                        </p>
                    </div>
                    <Link href="/forge">
                        <Button>
                            <ArrowRight className="h-4 w-4 mr-2" />
                            Ir a La Forja
                        </Button>
                    </Link>
                </div>
            ) : (
                <div className="grid gap-4">
                    {history.map((prompt) => (
                        <Card key={prompt.id} className="hover:shadow-sm transition-shadow">
                            <CardHeader className="flex flex-row items-start justify-between space-y-0 pb-2">
                                <div className="space-y-1">
                                    <div className="flex items-center gap-2">
                                        <CardTitle className="text-base line-clamp-1">
                                            {prompt.title || "Sin título"}
                                        </CardTitle>
                                        <Badge variant="outline" className={`${SYSTEM_COLORS[prompt.system]} text-[10px] px-1 py-0`}>
                                            {prompt.system}
                                        </Badge>
                                    </div>
                                    <CardDescription className="text-xs">
                                        {new Date(prompt.createdAt).toLocaleString()}
                                    </CardDescription>
                                </div>
                                <div className="flex items-center gap-1">
                                    <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => handleCopy(prompt.content)}>
                                        <Copy className="h-4 w-4" />
                                    </Button>
                                    <Link href={`/forge?system=${prompt.system}&edit=${prompt.id}`}>
                                        <Button variant="ghost" size="icon" className="h-8 w-8">
                                            <ArrowRight className="h-4 w-4" />
                                        </Button>
                                    </Link>
                                </div>
                            </CardHeader>
                            <CardContent>
                                <div className="bg-muted/50 p-3 rounded-md text-xs font-mono text-muted-foreground line-clamp-2">
                                    {prompt.content}
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            )}
        </div>
    );
}
