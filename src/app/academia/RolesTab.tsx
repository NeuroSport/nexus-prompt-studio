"use client";

import { useState } from "react";
import { ROLES, Role } from "@/data/academy-data";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Users, Copy } from "lucide-react";
import { toast } from "sonner";

export function RolesTab() {
    const [category, setCategory] = useState<string>("ALL");

    const filteredRoles = category === "ALL"
        ? ROLES
        : ROLES.filter(r => r.category === category);

    const categories = Array.from(new Set(ROLES.map(r => r.category)));

    const copyToClipboard = (text: string) => {
        navigator.clipboard.writeText(text);
        toast.success("Rol copiado al portapapeles");
    };

    return (
        <ScrollArea className="h-full p-6">
            <div className="space-y-6 max-w-5xl mx-auto">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                    <div>
                        <h2 className="text-2xl font-bold flex items-center gap-2">
                            <Users className="h-6 w-6 text-purple-500" />
                            Catálogo de Roles Expertos
                        </h2>
                        <p className="text-muted-foreground">
                            Asignar una "Persona" a la IA mejora drásticamente la calidad de la respuesta.
                        </p>
                    </div>
                    <div className="w-[200px]">
                        <Select value={category} onValueChange={setCategory}>
                            <SelectTrigger>
                                <SelectValue placeholder="Categoría" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="ALL">Todas</SelectItem>
                                {categories.map(c => (
                                    <SelectItem key={c} value={c}>{c}</SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                    {filteredRoles.map((role, i) => (
                        <Card key={i} className="flex flex-col">
                            <CardHeader className="pb-2">
                                <div className="flex justify-between items-start">
                                    <CardTitle className="text-base text-primary">{role.title}</CardTitle>
                                    <span className="text-[10px] bg-muted px-2 py-1 rounded text-muted-foreground uppercase">{role.category}</span>
                                </div>
                                <CardDescription>{role.description}</CardDescription>
                            </CardHeader>
                            <CardContent className="flex-1">
                                <div className="text-sm font-mono bg-muted/50 p-3 rounded-md border text-muted-foreground relative group">
                                    "{role.prompt}"
                                </div>
                            </CardContent>
                            <CardFooter className="pt-0">
                                <Button
                                    variant="outline"
                                    size="sm"
                                    className="w-full gap-2 text-xs"
                                    onClick={() => copyToClipboard(role.prompt)}
                                >
                                    <Copy className="h-3 w-3" /> Copiar Rol
                                </Button>
                            </CardFooter>
                        </Card>
                    ))}
                </div>
            </div>
        </ScrollArea>
    );
}
