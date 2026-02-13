import { Prompt } from "@/types";
import {
    Sheet,
    SheetContent,
    SheetDescription,
    SheetHeader,
    SheetTitle,
    SheetFooter,
} from "@/components/ui/sheet";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
// import { Separator } from "@/components/ui/separator"; // Note: Need to check if Separator exists, if not use hr
import { SYSTEM_COLORS } from "@/components/forge/system-schemas";
import { Copy, Edit, Trash2, Box, Calendar, Tag, Folder } from "lucide-react";
import { toast } from "sonner";
import { usePromptStore } from "@/store/usePromptStore";
import Link from "next/link";
import { format } from "date-fns";
import { es } from "date-fns/locale";

interface PromptDetailsSheetProps {
    prompt: Prompt | null;
    open: boolean;
    onOpenChange: (open: boolean) => void;
}

export function PromptDetailsSheet({ prompt, open, onOpenChange }: PromptDetailsSheetProps) {
    const { deletePrompt, skills, collections } = usePromptStore();

    if (!prompt) return null;

    const handleCopy = () => {
        navigator.clipboard.writeText(prompt.content);
        toast.success("Prompt copiado al portapapeles");
    };

    const handleDelete = () => {
        if (confirm("¿Estás seguro de eliminar este prompt?")) {
            deletePrompt(prompt.id);
            toast.success("Prompt eliminado");
            onOpenChange(false);
        }
    };

    const connectedSkills = prompt.connectedSkills
        ? skills.filter(s => prompt.connectedSkills!.includes(s.id))
        : [];

    const collection = collections.find(c => c.id === prompt.collectionId);

    return (
        <Sheet open={open} onOpenChange={onOpenChange}>
            <SheetContent className="w-full sm:max-w-xl flex flex-col h-full bg-background text-foreground border-l shadow-2xl" side="right">
                <SheetHeader className="space-y-4 pb-4 border-b">
                    <div className="flex items-start justify-between gap-4">
                        <div className="space-y-1">
                            <SheetTitle className="text-2xl font-bold leading-tight text-foreground">
                                {prompt.title}
                            </SheetTitle>
                            <SheetDescription className="flex items-center gap-2">
                                <Badge variant="outline" className={SYSTEM_COLORS[prompt.system]}>
                                    {prompt.system}
                                </Badge>
                                {collection && (
                                    <Badge variant="secondary" className="gap-1">
                                        <Folder className="h-3 w-3" />
                                        {collection.name}
                                    </Badge>
                                )}
                            </SheetDescription>
                        </div>
                    </div>
                    {prompt.description && (
                        <p className="text-sm text-muted-foreground italic">
                            "{prompt.description}"
                        </p>
                    )}
                </SheetHeader>

                <ScrollArea className="flex-1 -mx-6 px-6">
                    <div className="space-y-6 py-6">
                        {/* THE PROMPT */}
                        <div className="space-y-3">
                            <h3 className="text-sm font-medium text-foreground uppercase tracking-wider flex items-center gap-2">
                                <span className="w-1 h-4 bg-primary rounded-full"></span>
                                El Prompt
                            </h3>
                            <div className="bg-muted/30 p-4 rounded-lg border font-mono text-sm whitespace-pre-wrap leading-relaxed">
                                {prompt.content}
                            </div>
                        </div>

                        {/* SKILLS */}
                        {connectedSkills.length > 0 && (
                            <div className="space-y-3">
                                <h3 className="text-sm font-medium text-foreground uppercase tracking-wider flex items-center gap-2">
                                    <Box className="h-4 w-4 text-orange-500" />
                                    Skills Conectadas ({connectedSkills.length})
                                </h3>
                                <div className="grid grid-cols-1 gap-2">
                                    {connectedSkills.map(skill => (
                                        <div key={skill.id} className="flex items-center gap-3 p-3 rounded-md border bg-card hover:bg-accent/50 transition-colors">
                                            <div className="h-8 w-8 rounded-full bg-orange-100 dark:bg-orange-900/30 flex items-center justify-center shrink-0">
                                                <Box className="h-4 w-4 text-orange-600 dark:text-orange-400" />
                                            </div>
                                            <div>
                                                <p className="font-medium text-sm">{skill.name}</p>
                                                <p className="text-xs text-muted-foreground line-clamp-1">{skill.description}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* VARIABLES */}
                        {prompt.variables && Object.keys(prompt.variables).length > 0 && (
                            <div className="space-y-3">
                                <h3 className="text-sm font-medium text-foreground uppercase tracking-wider flex items-center gap-2">
                                    <Tag className="h-4 w-4 text-blue-500" />
                                    Variables Originales
                                </h3>
                                <div className="grid grid-cols-2 gap-2">
                                    {Object.entries(prompt.variables).map(([key, value]) => (
                                        <div key={key} className="p-2 rounded bg-muted/50 text-xs border">
                                            <span className="font-semibold text-muted-foreground block mb-1 uppercase text-[10px]">{key}</span>
                                            <span className="line-clamp-2">{String(value)}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* METADATA */}
                        <div className="flex flex-wrap gap-4 text-xs text-muted-foreground pt-4 border-t">
                            <div className="flex items-center gap-1">
                                <Calendar className="h-3 w-3" />
                                Creado: {format(new Date(prompt.createdAt), "PPP", { locale: es })}
                            </div>
                            <div className="flex items-center gap-1">
                                <Tag className="h-3 w-3" />
                                v{prompt.version}
                            </div>
                        </div>
                    </div>
                </ScrollArea>

                <SheetFooter className="pt-4 border-t gap-2 sm:justify-between">
                    <Button variant="destructive" size="sm" onClick={handleDelete} className="w-full sm:w-auto">
                        <Trash2 className="h-4 w-4 mr-2" />
                        Eliminar
                    </Button>
                    <div className="flex gap-2 w-full sm:w-auto">
                        <Link href={`/forge?system=${prompt.system}&edit=${prompt.id}`} className="w-full sm:w-auto">
                            <Button variant="outline" size="sm" className="w-full">
                                <Edit className="h-4 w-4 mr-2" />
                                Auditoría / Editar
                            </Button>
                        </Link>
                        <Button onClick={handleCopy} size="sm" className="w-full sm:w-auto">
                            <Copy className="h-4 w-4 mr-2" />
                            Copiar
                        </Button>
                    </div>
                </SheetFooter>
            </SheetContent>
        </Sheet>
    );
}
