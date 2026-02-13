"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import {
    LayoutDashboard,
    Hammer,
    Library,
    GraduationCap,
    Settings,
    Menu,
    Folder,
    Plus,
    Trash2,
    Clock,
    Box,
    Network,
    Database,
    Scale,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState, useEffect } from "react";
import { usePromptStore } from "@/store/usePromptStore";
import { RefreshCw } from "lucide-react";
import { toast } from "sonner";
import { INITIAL_PROMPTS } from "@/data/prompts-seed";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";


// ... (imports)

const navItems = [
    {
        title: "El Hub",
        href: "/",
        icon: LayoutDashboard,
        variant: "default",
    },
    {
        title: "La Forja",
        href: "/forge",
        icon: Hammer,
        variant: "ghost",
    },
    {
        title: "Lienzo",
        href: "/canvas",
        icon: Network,
        variant: "ghost",
    },
    {
        title: "La Bóveda",
        href: "/vault",
        icon: Library,
        variant: "ghost",
    },
    {
        title: "Base de Conocimiento",
        href: "/knowledge",
        icon: Database,
        variant: "ghost",
    },
    {
        title: "Arena (Evals)",
        href: "/evals",
        icon: Scale,
        variant: "ghost",
    },
    {
        title: "Academia",
        href: "/academia",
        icon: GraduationCap,
        variant: "ghost",
    },
    {
        title: "Historial",
        href: "/history",
        icon: Clock,
        variant: "ghost",
    },
    {
        title: "Skill Studio",
        href: "/skills",
        icon: Box,
        variant: "ghost",
    },
];

function CreateCollectionDialog() {
    const [open, setOpen] = useState(false);
    const [name, setName] = useState("");
    const createCollection = usePromptStore(state => state.createCollection);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!name.trim()) return;
        createCollection(name);
        setName("");
        setOpen(false);
        toast.success("Colección creada");
    };

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
                <Button variant="ghost" size="icon" className="h-5 w-5 hover:bg-muted text-muted-foreground">
                    <Plus className="h-4 w-4" />
                </Button>
            </DialogTrigger>
            <DialogContent className="bg-background text-foreground border-border sm:max-w-[425px]">
                <DialogHeader>
                    <DialogTitle className="text-foreground">Nueva Colección</DialogTitle>
                    <DialogDescription className="text-muted-foreground">Crea una carpeta para organizar tus prompts.</DialogDescription>
                </DialogHeader>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="space-y-2">
                        <Label htmlFor="name" className="text-foreground">Nombre</Label>
                        <Input
                            id="name"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="Ej: Marketing, Coding..."
                            autoFocus
                            className="bg-background text-foreground border-input"
                        />
                    </div>
                    <Button type="submit" disabled={!name.trim()}>Crear</Button>
                </form>
            </DialogContent>
        </Dialog>
    );
}

export function Sidebar() {
    const pathname = usePathname();
    const [isMobileOpen, setIsMobileOpen] = useState(false);
    const [mounted, setMounted] = useState(false);
    const collections = usePromptStore(state => state.collections);
    const deleteCollection = usePromptStore(state => state.deleteCollection);

    // Evitar mismatch de hidratación esperando al montaje para mostrar estado persistente
    useEffect(() => {
        setMounted(true);
    }, []);

    return (
        <>
            {/* Mobile Toggle */}
            <div className="md:hidden p-4 fixed top-0 left-0 right-0 z-50 bg-background border-b flex items-center justify-between">
                <span className="font-bold text-lg">NexusPrompt Studio</span>
                <Button variant="ghost" size="icon" onClick={() => setIsMobileOpen(!isMobileOpen)}>
                    <Menu className="h-6 w-6" />
                </Button>
            </div>

            {/* Sidebar Container */}
            <aside
                className={cn(
                    "fixed inset-y-0 left-0 z-40 w-64 bg-card border-r transition-transform duration-300 ease-in-out md:translate-x-0",
                    isMobileOpen ? "translate-x-0" : "-translate-x-full",
                    "md:relative md:block" // Always show on desktop
                )}
            >
                <div className="flex flex-col h-full">
                    {/* Header */}
                    <div className="p-6 border-b">
                        <h1 className="text-2xl font-bold bg-gradient-to-r from-primary to-purple-600 bg-clip-text text-transparent">
                            NexusPrompt
                        </h1>
                        <p className="text-xs text-muted-foreground mt-1">Prompt Engineering IDE</p>
                    </div>

                    {/* Navigation */}
                    <nav className="flex-1 p-4 space-y-6 overflow-y-auto">
                        <div className="space-y-2">
                            {navItems.map((item) => {
                                const isActive = pathname === item.href || (item.href !== '/' && pathname.startsWith(item.href));
                                return (
                                    <Link
                                        key={item.href}
                                        href={item.href}
                                        onClick={() => setIsMobileOpen(false)}
                                    >
                                        <span
                                            className={cn(
                                                "flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground",
                                                isActive ? "bg-accent text-accent-foreground" : "text-muted-foreground"
                                            )}
                                        >
                                            <item.icon className="h-4 w-4" />
                                            {item.title}
                                        </span>
                                    </Link>
                                );
                            })}
                        </div>

                        {/* Collections Section */}
                        <div className="space-y-2">
                            <div className="flex items-center justify-between px-3">
                                <span className="text-xs font-semibold text-muted-foreground tracking-wider uppercase">Colecciones</span>
                                <CreateCollectionDialog />
                            </div>
                            <div className="space-y-1">
                                {mounted ? collections.map((collection) => (
                                    <div key={collection.id} className="group flex items-center justify-between hover:bg-accent/50 rounded-md pr-2">
                                        <Link
                                            href={`/vault?collectionId=${collection.id}`}
                                            className="flex-1 flex items-center gap-3 px-3 py-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
                                            onClick={() => setIsMobileOpen(false)}
                                        >
                                            <Folder className="h-4 w-4" />
                                            <span className="truncate max-w-[120px]">{collection.name}</span>
                                        </Link>
                                        <Button
                                            variant="ghost"
                                            size="icon"
                                            className="h-6 w-6 opacity-0 group-hover:opacity-100 transition-opacity"
                                            onClick={(e) => {
                                                e.preventDefault();
                                                if (confirm('¿Borrar esta colección?')) deleteCollection(collection.id);
                                            }}
                                        >
                                            <Trash2 className="h-3 w-3 text-destructive" />
                                        </Button>
                                    </div>
                                )) : (
                                    // Skeleton loading for server/initial render match
                                    <p className="px-3 text-xs text-muted-foreground/40 italic">Cargando...</p>
                                )}
                                {mounted && collections.length === 0 && (
                                    <p className="px-3 text-xs text-muted-foreground/60 italic">Sin colecciones</p>
                                )}
                            </div>
                        </div>
                    </nav>

                    {/* Footer */}
                    <div className="p-4 border-t space-y-2">
                        <p className="text-xs text-muted-foreground text-center mb-2">
                            v1.0.0 Alpha
                        </p>
                        <Button
                            variant="outline"
                            size="sm"
                            className="w-full text-xs h-7"
                            onClick={() => {
                                if (confirm("¿Recargar los 100 prompts iniciales? Esto borrará tus cambios actuales.")) {
                                    usePromptStore.getState().prompts = []; // Clear first
                                    INITIAL_PROMPTS.forEach(p => usePromptStore.getState().addPrompt(p));
                                    toast.success("Bóveda recargada con éxito");
                                    window.location.reload();
                                }
                            }}
                        >
                            <RefreshCw className="h-3 w-3 mr-2" />
                            Recargar Bóveda
                        </Button>
                    </div>
                </div>

            </aside>

            {/* Overlay for mobile */}
            {
                isMobileOpen && (
                    <div
                        className="fixed inset-0 z-30 bg-background/80 backdrop-blur-sm md:hidden"
                        onClick={() => setIsMobileOpen(false)}
                    />
                )
            }
        </>
    );
}
