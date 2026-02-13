import { useState } from "react";
import { SYSTEM_STRUCTURES } from "@/data/academy-data";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Layers } from "lucide-react";

export function StructureTab() {
    const [selectedSystem, setSelectedSystem] = useState<string>("ROCKET");
    const structures = SYSTEM_STRUCTURES[selectedSystem as keyof typeof SYSTEM_STRUCTURES] || SYSTEM_STRUCTURES["ROCKET"];

    return (
        <ScrollArea className="h-full p-6">
            <div className="space-y-6 max-w-4xl mx-auto">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                    <div>
                        <h2 className="text-2xl font-bold flex items-center gap-2">
                            <Layers className="h-6 w-6 text-blue-500" />
                            Anatomía de Sistemas
                        </h2>
                        <p className="text-muted-foreground">
                            Visualiza la estructura interna y los componentes clave de cada sistema de prompting.
                        </p>
                    </div>
                    <div className="w-[200px]">
                        <Select value={selectedSystem} onValueChange={setSelectedSystem}>
                            <SelectTrigger>
                                <SelectValue placeholder="Sistema" />
                            </SelectTrigger>
                            <SelectContent>
                                {Object.keys(SYSTEM_STRUCTURES).map(sys => (
                                    <SelectItem key={sys} value={sys}>{sys}</SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>
                </div>

                <div className="space-y-4">
                    {structures.map((item, i) => (
                        <div key={i} className="flex gap-4 p-4 border rounded-lg bg-muted/20 items-start hover:bg-muted/30 transition-colors">
                            <div className={`font-bold text-2xl w-12 h-12 flex items-center justify-center rounded-full bg-background border shadow-sm shrink-0 ${item.color || 'text-primary'}`}>
                                {item.letter}
                            </div>
                            <div className="flex-1">
                                <h3 className={`font-bold text-lg mb-1 ${item.color || 'text-primary'}`}>{item.name}</h3>
                                <p className="text-sm text-muted-foreground">{item.desc}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </ScrollArea>
    );
}
