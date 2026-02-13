import { SYSTEM_GUIDES } from "@/data/academy-data";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { LayoutGrid, CheckCircle2 } from "lucide-react";

export function SystemGuideTab() {
    return (
        <ScrollArea className="h-full p-6">
            <div className="space-y-8 max-w-4xl mx-auto">
                <section>
                    <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
                        <LayoutGrid className="h-6 w-6 text-orange-500" />
                        Guía de Sistemas de Prompting
                    </h2>
                    <p className="text-muted-foreground mb-6">
                        NexusPrompt incluye varios "Sistemas Operativos" para tus prompts. Elige el adecuado según tu objetivo.
                    </p>

                    <div className="grid gap-6">
                        {SYSTEM_GUIDES.map((sys) => (
                            <Card key={sys.id} className="grid md:grid-cols-[200px_1fr] overflow-hidden">
                                <div className="bg-muted/30 p-6 flex flex-col justify-center border-r md:border-r-muted">
                                    <h3 className="font-bold text-lg">{sys.title}</h3>
                                    <p className="text-sm text-muted-foreground">{sys.subtitle}</p>
                                </div>
                                <div className="p-6 space-y-4">
                                    <p className="text-sm">{sys.description}</p>
                                    <div className="flex items-start gap-2 text-sm bg-blue-500/10 p-3 rounded-md text-blue-600 dark:text-blue-400">
                                        <CheckCircle2 className="h-4 w-4 mt-0.5 shrink-0" />
                                        <span><strong>Uso Ideal:</strong> {sys.useCase}</span>
                                    </div>
                                </div>
                            </Card>
                        ))}
                    </div>
                </section>
            </div>
        </ScrollArea>
    );
}
