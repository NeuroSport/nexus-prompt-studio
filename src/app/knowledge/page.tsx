"use client";

import React, { useState, useCallback } from 'react';
// import { useDropzone } from 'react-dropzone'; // We need to install this or use simple input
import { useKnowledgeStore } from '@/store/useKnowledgeStore';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Upload, FileText, File, Trash2, Search, Database, Bot } from 'lucide-react';
import { toast } from 'sonner';

export default function KnowledgeBasePage() {
    const { documents, addDocument, removeDocument, searchDocuments } = useKnowledgeStore();
    const [query, setQuery] = useState("");
    const [results, setResults] = useState<any[]>([]);
    const [isSearching, setIsSearching] = useState(false);

    // Simple file upload handler (simulated text extraction)
    const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const files = e.target.files;
        if (!files) return;

        Array.from(files).forEach(file => {
            const reader = new FileReader();
            reader.onload = (event) => {
                const text = event.target?.result as string;

                addDocument({
                    id: Math.random().toString(36).substring(7),
                    name: file.name,
                    type: file.name.endsWith('.pdf') ? 'pdf' : file.name.endsWith('.md') ? 'md' : 'txt',
                    content: text, // In real app, we'd need PDF parsing
                    size: file.size,
                    uploadDate: new Date().toISOString()
                });
                toast.success(`Documento ${file.name} procesado`);
            };
            reader.readAsText(file); // Naive text reading
        });
    };

    const handleSearch = () => {
        if (!query.trim()) {
            setResults([]);
            return;
        }
        setIsSearching(true);
        const searchResults = searchDocuments(query);
        setTimeout(() => { // Simulate network delay
            setResults(searchResults);
            setIsSearching(false);
        }, 600);
    };

    return (
        <div className="h-full flex flex-col p-6 space-y-6">
            <header>
                <h1 className="text-3xl font-bold flex items-center gap-2">
                    <Database className="h-8 w-8 text-blue-500" />
                    Base de Conocimiento (RAG Lite)
                </h1>
                <p className="text-muted-foreground mt-2">
                    Sube documentos para que tus agentes tengan contexto.
                    (Simulación: los archivos se procesan localmente como texto plano).
                </p>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 flex-1 overflow-hidden">
                {/* Upload & List Section */}
                <Card className="md:col-span-1 p-4 flex flex-col h-full bg-card">
                    <div className="mb-4">
                        <h2 className="font-semibold flex items-center gap-2 mb-4">
                            <Upload className="w-4 h-4" /> Subir Documentos
                        </h2>
                        <div className="border-2 border-dashed rounded-lg p-8 text-center hover:bg-muted transition-colors cursor-pointer relative">
                            <input
                                type="file"
                                multiple
                                accept=".txt,.md,.json,.csv" // Restricting to text-based for MVP
                                className="absolute inset-0 opacity-0 cursor-pointer"
                                onChange={handleFileUpload}
                            />
                            <div className="pointer-events-none">
                                <Upload className="w-8 h-8 mx-auto text-muted-foreground mb-2" />
                                <p className="text-sm font-medium">Arrastra o haz clic</p>
                                <p className="text-xs text-muted-foreground mt-1">Soporta .txt, .md, .json</p>
                            </div>
                        </div>
                    </div>

                    <div className="flex-1 overflow-hidden flex flex-col">
                        <h3 className="text-sm font-semibold mb-2">Documentos Indexados ({documents.length})</h3>
                        <ScrollArea className="flex-1">
                            <div className="space-y-2 pr-4">
                                {documents.length === 0 && (
                                    <p className="text-sm text-muted-foreground italic text-center py-4">No hay documentos.</p>
                                )}
                                {documents.map(doc => (
                                    <div key={doc.id} className="flex items-center justify-between p-2 bg-muted/30 rounded border shadow-sm group">
                                        <div className="flex items-center gap-2 overflow-hidden">
                                            <FileText className="w-4 h-4 text-blue-500 shrink-0" />
                                            <div className="truncate">
                                                <p className="text-sm font-medium truncate">{doc.name}</p>
                                                <p className="text-[10px] text-muted-foreground">
                                                    {(doc.size / 1024).toFixed(1)} KB • {new Date(doc.uploadDate).toLocaleDateString()}
                                                </p>
                                            </div>
                                        </div>
                                        <Button
                                            variant="ghost"
                                            size="icon"
                                            className="opacity-0 group-hover:opacity-100 h-6 w-6 text-destructive"
                                            onClick={() => {
                                                if (confirm('¿Borrar documento?')) removeDocument(doc.id);
                                            }}
                                        >
                                            <Trash2 className="w-3 h-3" />
                                        </Button>
                                    </div>
                                ))}
                            </div>
                        </ScrollArea>
                    </div>
                </Card>

                {/* Search & Test Section */}
                <Card className="md:col-span-2 p-6 flex flex-col h-full bg-card">
                    <div className="flex items-center gap-2 mb-6">
                        <Bot className="w-6 h-6 text-purple-500" />
                        <h2 className="font-semibold text-lg">Prueba de Recuperación (Retrieval)</h2>
                    </div>

                    <div className="flex gap-2 mb-6">
                        <Input
                            placeholder="Haz una pregunta o busca términos en tus documentos..."
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                            onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                            className="flex-1"
                        />
                        <Button onClick={handleSearch} disabled={isSearching}>
                            {isSearching ? <span className="animate-spin">⌛</span> : <Search className="w-4 h-4" />}
                        </Button>
                    </div>

                    <div className="flex-1 bg-muted/10 rounded-lg p-4 overflow-y-auto">
                        {!query && results.length === 0 && (
                            <div className="h-full flex flex-col items-center justify-center text-muted-foreground opacity-50">
                                <Search className="w-12 h-12 mb-2" />
                                <p>Realiza una búsqueda para ver qué fragmentos recupera el sistema.</p>
                            </div>
                        )}

                        {results.length > 0 && (
                            <div className="space-y-4">
                                <div className="text-sm font-medium text-muted-foreground">
                                    Encontrados {results.length} fragmentos relevantes:
                                </div>
                                {results.map((res, idx) => {
                                    const doc = documents.find(d => d.id === res.documentId);
                                    return (
                                        <div key={idx} className="bg-card p-4 rounded border border-l-4 border-l-purple-500 shadow-sm animate-in fade-in slide-in-from-bottom-2">
                                            <div className="flex justify-between items-start mb-2">
                                                <span className="text-xs font-bold bg-purple-500/10 text-purple-500 px-2 py-0.5 rounded">
                                                    {doc?.name}
                                                </span>
                                                <span className="text-xs text-muted-foreground">Score: {res.score}</span>
                                            </div>
                                            <p className="text-sm text-foreground/90 font-mono bg-muted p-2 rounded">
                                                "...{res.contentSnippet}..."
                                            </p>
                                        </div>
                                    );
                                })}
                            </div>
                        )}

                        {query && results.length === 0 && !isSearching && (
                            <p className="text-center text-muted-foreground py-10">No se encontraron coincidencias.</p>
                        )}
                    </div>
                </Card>
            </div>
        </div>
    );
}
