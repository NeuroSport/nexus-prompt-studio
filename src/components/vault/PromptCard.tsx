"use client";

import { Prompt, PromptSystem } from "@/types";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { SYSTEM_COLORS } from "@/components/forge/system-schemas";
import { Copy, Edit, Star, Trash2, FolderPlus, Folder } from "lucide-react";
import { toast } from "sonner";
import { usePromptStore } from "@/store/usePromptStore";
import Link from "next/link";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

interface PromptCardProps {
    prompt: Prompt;
}

import { PromptDetailsSheet } from "./PromptDetailsSheet";
import { useState } from "react";

export function PromptCard({ prompt }: PromptCardProps) {
    const toggleFavorite = usePromptStore(state => state.toggleFavorite);
    const deletePrompt = usePromptStore(state => state.deletePrompt);
    const updatePrompt = usePromptStore(state => state.updatePrompt);
    const collections = usePromptStore(state => state.collections);
    const [sheetOpen, setSheetOpen] = useState(false);

    const handleCopy = (e: React.MouseEvent) => {
        e.stopPropagation();
        navigator.clipboard.writeText(prompt.content);
        toast.success("Prompt copiado");
    };

    const handleAddToCollection = (collectionId: string, collectionName: string) => {
        updatePrompt(prompt.id, { collectionId });
        toast.success(`Añadido a ${collectionName}`);
    };

    const handleRemoveFromCollection = () => {
        updatePrompt(prompt.id, { collectionId: undefined });
        toast.success("Removido de la colección");
    };

    const currentCollection = collections.find(c => c.id === prompt.collectionId);

    return (
        <>
            <Card
                className="flex flex-col h-full hover:shadow-md transition-shadow relative group cursor-pointer hover:border-primary/50"
                onClick={() => setSheetOpen(true)}
            >
                <CardHeader className="pb-3">
                    <div className="flex justify-between items-start gap-2">
                        <Badge variant="outline" className={`${SYSTEM_COLORS[prompt.system]} border-current/20`}>
                            {prompt.system}
                        </Badge>
                        <div className="flex gap-1">
                            {prompt.collectionId && (
                                <Badge variant="secondary" className="text-[10px] h-5 bg-muted text-muted-foreground gap-1" title={currentCollection?.name}>
                                    <Folder className="h-3 w-3" />
                                    <span className="max-w-[60px] truncate">{currentCollection?.name}</span>
                                </Badge>
                            )}
                            <Button
                                variant="ghost"
                                size="icon"
                                className={`h-6 w-6 ${prompt.isFavorite ? "text-yellow-500 fill-yellow-500" : "text-muted-foreground"}`}
                                onClick={(e) => {
                                    e.stopPropagation();
                                    toggleFavorite(prompt.id);
                                }}
                            >
                                <Star className="h-4 w-4" />
                            </Button>
                        </div>
                    </div>
                    <CardTitle className="text-lg leading-tight mt-2 line-clamp-1" title={prompt.title}>
                        {prompt.title}
                    </CardTitle>
                </CardHeader>

                <CardContent className="flex-1 pb-3">
                    <p className="text-xs text-muted-foreground line-clamp-3 mb-2 min-h-[3rem]">
                        {prompt.content}
                    </p>
                    <div className="flex flex-wrap gap-1 mt-2">
                        {prompt.tags.map(tag => (
                            <span key={tag} className="text-[10px] bg-secondary px-1.5 py-0.5 rounded text-secondary-foreground">
                                #{tag}
                            </span>
                        ))}
                    </div>
                </CardContent>

                <CardFooter className="pt-0 flex justify-between gap-2 border-t mt-auto p-4">
                    <div className="flex gap-1">
                        <Button variant="ghost" size="icon" className="h-8 w-8" onClick={handleCopy} title="Copiar">
                            <Copy className="h-4 w-4" />
                        </Button>

                        <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                                <Button
                                    variant="ghost"
                                    size="icon"
                                    className="h-8 w-8"
                                    title="Añadir a Colección"
                                    onClick={(e) => e.stopPropagation()}
                                >
                                    <FolderPlus className="h-4 w-4" />
                                </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="start" onClick={(e) => e.stopPropagation()}>
                                <DropdownMenuLabel>Colecciones</DropdownMenuLabel>
                                <DropdownMenuSeparator />
                                {collections.map((collection) => (
                                    <DropdownMenuItem
                                        key={collection.id}
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            handleAddToCollection(collection.id, collection.name);
                                        }}
                                        className={prompt.collectionId === collection.id ? "bg-accent" : ""}
                                    >
                                        <Folder className="h-4 w-4 mr-2 text-muted-foreground" />
                                        {collection.name}
                                    </DropdownMenuItem>
                                ))}
                                {collections.length === 0 && (
                                    <div className="p-2 text-xs text-muted-foreground text-center">
                                        No hay colecciones.
                                        <br />Crea una en el menú lateral.
                                    </div>
                                )}
                                {prompt.collectionId && (
                                    <>
                                        <DropdownMenuSeparator />
                                        <DropdownMenuItem
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                handleRemoveFromCollection();
                                            }}
                                            className="text-destructive focus:text-destructive"
                                        >
                                            <Trash2 className="h-4 w-4 mr-2" />
                                            Remover de colección
                                        </DropdownMenuItem>
                                    </>
                                )}
                            </DropdownMenuContent>
                        </DropdownMenu>

                        <Link href={`/forge?system=${prompt.system}&edit=${prompt.id}`} onClick={(e) => e.stopPropagation()}>
                            <Button variant="ghost" size="icon" className="h-8 w-8" title="Editar / Reutilizar">
                                <Edit className="h-4 w-4" />
                            </Button>
                        </Link>
                    </div>

                    <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8 text-destructive hover:text-destructive hover:bg-destructive/10"
                        onClick={(e) => {
                            e.stopPropagation();
                            if (confirm("¿Estás seguro de eliminar este prompt?")) {
                                deletePrompt(prompt.id);
                                toast.success("Prompt eliminado");
                            }
                        }}
                    >
                        <Trash2 className="h-4 w-4" />
                    </Button>
                </CardFooter>
            </Card>

            <PromptDetailsSheet
                prompt={prompt}
                open={sheetOpen}
                onOpenChange={setSheetOpen}
            />
        </>
    );
}
