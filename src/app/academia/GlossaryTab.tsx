import { GLOSSARY_TERMS } from "@/data/academy-data";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { BookOpen } from "lucide-react";

export function GlossaryTab() {
    return (
        <ScrollArea className="h-full p-6">
            <div className="space-y-8 max-w-4xl mx-auto">
                <section>
                    <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
                        <BookOpen className="h-6 w-6 text-primary" />
                        Glosario Técnico de Prompt Engineering
                    </h2>
                    <p className="text-muted-foreground mb-6">
                        Conceptos clave para entender cómo "piensan" los LLMs y cómo controlarlos.
                    </p>

                    <div className="grid gap-6 md:grid-cols-2">
                        {GLOSSARY_TERMS.map((term, i) => (
                            <Card key={i} className="flex flex-col">
                                <CardHeader className="pb-2">
                                    <div className="flex justify-between items-start">
                                        <CardTitle className="text-base font-bold text-primary">{term.term}</CardTitle>
                                        <Badge variant={
                                            term.category === 'BASICS' ? 'secondary' :
                                                term.category === 'RISKS' ? 'destructive' : 'default'
                                        }>{term.category}</Badge>
                                    </div>
                                </CardHeader>
                                <CardContent className="flex-1 space-y-2">
                                    <p className="text-sm text-muted-foreground">
                                        {term.definition}
                                    </p>
                                    {term.example && (
                                        <div className="bg-muted p-2 rounded text-xs font-mono border-l-2 border-primary/50">
                                            {term.example}
                                        </div>
                                    )}
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                </section>
            </div>
        </ScrollArea>
    );
}
