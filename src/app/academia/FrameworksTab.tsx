import { FRAMEWORKS } from "@/data/frameworks";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { BrainCircuit, ChevronDown } from "lucide-react";
import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@/components/ui/accordion";

export function FrameworksTab() {
    // Group by category
    const grouped = FRAMEWORKS.reduce((acc, fw) => {
        if (!acc[fw.group]) acc[fw.group] = [];
        acc[fw.group].push(fw);
        return acc;
    }, {} as Record<string, typeof FRAMEWORKS>);

    return (
        <ScrollArea className="h-full p-6">
            <div className="space-y-8 max-w-4xl mx-auto">
                <section>
                    <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
                        <BrainCircuit className="h-6 w-6 text-indigo-500" />
                        Biblioteca de Marcos de Trabajo (30+)
                    </h2>
                    <p className="text-muted-foreground mb-6">
                        Colección de metodologías probadas de negocios, ingeniería, psicología y diseño, adaptadas para generación de prompts.
                    </p>

                    <div className="space-y-8">
                        {Object.entries(grouped).map(([group, frameworks]) => (
                            <div key={group} className="space-y-4">
                                <h3 className="text-xl font-semibold border-b pb-2 text-foreground/80">{group}</h3>
                                <div className="grid gap-4 md:grid-cols-2">
                                    {frameworks.map(fw => (
                                        <Card key={fw.id} className="overflow-hidden flex flex-col">
                                            <CardHeader className="pb-3 bg-muted/20">
                                                <div className="flex justify-between items-start gap-2">
                                                    <CardTitle className="text-base font-bold text-primary">{fw.label}</CardTitle>
                                                    <Badge variant="outline" className="text-[10px] uppercase">{fw.group}</Badge>
                                                </div>
                                                <CardDescription className="line-clamp-2 min-h-[40px]">
                                                    {fw.description}
                                                </CardDescription>
                                            </CardHeader>
                                            <CardContent className="pt-4 flex-1">
                                                <Accordion type="single" collapsible className="w-full">
                                                    <AccordionItem value="formula" className="border-b-0">
                                                        <AccordionTrigger className="py-2 hover:no-underline text-xs text-muted-foreground">
                                                            Ver Fórmula / Pasos
                                                        </AccordionTrigger>
                                                        <AccordionContent>
                                                            <div className="text-xs font-mono bg-muted p-3 rounded-md whitespace-pre-wrap border">
                                                                {fw.formula}
                                                            </div>
                                                        </AccordionContent>
                                                    </AccordionItem>
                                                </Accordion>
                                            </CardContent>
                                        </Card>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </section>
            </div>
        </ScrollArea>
    );
}
