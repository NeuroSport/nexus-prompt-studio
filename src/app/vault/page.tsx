"use client";

import { useState, useEffect } from "react";
import { usePromptStore } from "@/store/usePromptStore";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { PromptCard } from "@/components/vault/PromptCard";
import { Search, FilterX } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function VaultPage() {
    const { prompts, filter, setFilter, getFilteredPrompts } = usePromptStore();
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    if (!mounted) return null;

    const filteredPrompts = getFilteredPrompts();

    return (
        <div className="space-y-6">
            <div className="flex flex-col gap-2">
                <h1 className="text-3xl font-bold tracking-tight">La Bóveda</h1>
                <p className="text-muted-foreground">Gestiona tu colección de prompts maestros.</p>
            </div>

            {/* Filters Toolbar */}
            <div className="flex flex-col md:flex-row gap-4 items-end md:items-center bg-card p-4 rounded-lg border">
                <div className="relative flex-1 w-full">
                    <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                    <Input
                        placeholder="Buscar por título o contenido..."
                        className="pl-9"
                        value={filter.search}
                        onChange={(e) => setFilter({ search: e.target.value })}
                    />
                </div>

                <div className="flex gap-2 w-full md:w-auto">
                    <Select
                        value={filter.system}
                        onValueChange={(val: any) => setFilter({ system: val })}
                    >
                        <SelectTrigger className="w-[180px]">
                            <SelectValue placeholder="Sistema" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="ALL">Todos los Sistemas</SelectItem>
                            <SelectItem value="ROCKET">ROCKET</SelectItem>
                            <SelectItem value="CO-STAR">CO-STAR</SelectItem>
                            <SelectItem value="7-PILLARS">7-PILLARS</SelectItem>
                        </SelectContent>
                    </Select>

                    <Select
                        value={filter.difficulty}
                        onValueChange={(val: any) => setFilter({ difficulty: val })}
                    >
                        <SelectTrigger className="w-[140px]">
                            <SelectValue placeholder="Dificultad" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="ALL">Todas</SelectItem>
                            <SelectItem value="BEGINNER">Principiante</SelectItem>
                            <SelectItem value="INTERMEDIATE">Intermedio</SelectItem>
                            <SelectItem value="EXPERT">Experto</SelectItem>
                        </SelectContent>
                    </Select>

                    <Select
                        value={filter.tool}
                        onValueChange={(val: any) => setFilter({ tool: val })}
                    >
                        <SelectTrigger className="w-[140px]">
                            <SelectValue placeholder="Herramienta" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="ALL">Todas</SelectItem>
                            <SelectItem value="CHATGPT">ChatGPT</SelectItem>
                            <SelectItem value="CLAUDE">Claude</SelectItem>
                            <SelectItem value="MIDJOURNEY">Midjourney</SelectItem>
                            <SelectItem value="ANY">Cualquiera</SelectItem>
                        </SelectContent>
                    </Select>

                    <Button
                        variant={filter.onlyFavorites ? "secondary" : "outline"}
                        onClick={() => setFilter({ onlyFavorites: !filter.onlyFavorites })}
                        className="whitespace-nowrap"
                    >
                        {filter.onlyFavorites ? "★ Favoritos" : "☆ Favoritos"}
                    </Button>

                    {(filter.search || filter.system !== 'ALL' || filter.category !== 'ALL' || filter.difficulty !== 'ALL' || filter.tool !== 'ALL' || filter.onlyFavorites) && (
                        <Button variant="ghost" size="icon" onClick={() => setFilter({ search: '', system: 'ALL', category: 'ALL', difficulty: 'ALL', tool: 'ALL', onlyFavorites: false })} title="Limpiar filtros">
                            <FilterX className="h-4 w-4" />
                        </Button>
                    )}
                </div>
            </div>

            {/* Grid */}
            {filteredPrompts.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                    {filteredPrompts.map(prompt => (
                        <PromptCard key={prompt.id} prompt={prompt} />
                    ))}
                </div>
            ) : (
                <div className="text-center py-20 text-muted-foreground">
                    <p className="text-lg">No se encontraron prompts.</p>
                    <p className="text-sm">Prueba a ajustar los filtros o crea uno nuevo en La Forja.</p>
                </div>
            )}
        </div>
    );
}
