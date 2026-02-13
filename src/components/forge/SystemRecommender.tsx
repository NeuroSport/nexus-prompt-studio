import { useState } from "react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { RECOMMENDATION_SCENARIOS } from "@/data/wizard-data";
import { PromptSystem } from "@/types";
import { Wand2, ArrowRight } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

interface SystemRecommenderProps {
    onSelectSystem: (system: PromptSystem) => void;
}

export function SystemRecommender({ onSelectSystem }: SystemRecommenderProps) {
    const [open, setOpen] = useState(false);

    const handleSelect = (system: PromptSystem) => {
        onSelectSystem(system);
        setOpen(false);
    };

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
                <Button variant="ghost" size="sm" className="gap-2 text-primary hover:text-primary/80">
                    <Wand2 className="h-4 w-4" />
                    ¿No sabes cuál elegir?
                </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto bg-background text-foreground border-border">
                <DialogHeader>
                    <DialogTitle className="text-2xl font-bold flex items-center gap-2">
                        <Wand2 className="h-6 w-6 text-purple-500" />
                        Asistente de Selección
                    </DialogTitle>
                    <DialogDescription className="text-base">
                        Cuéntame qué necesitas hacer y te recomendaré el sistema perfecto.
                    </DialogDescription>
                </DialogHeader>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                    {RECOMMENDATION_SCENARIOS.map((scenario) => (
                        <Card
                            key={scenario.id}
                            className="cursor-pointer hover:bg-muted/50 transition-colors border-l-4 border-l-transparent hover:border-l-primary group"
                            onClick={() => handleSelect(scenario.recommendedSystem)}
                        >
                            <CardContent className="p-4 space-y-2">
                                <h3 className="font-semibold text-lg group-hover:text-primary transition-colors">
                                    {scenario.label}
                                </h3>
                                <p className="text-sm text-muted-foreground line-clamp-2">
                                    {scenario.description}
                                </p>
                                <div className="pt-2 flex items-center justify-between text-xs font-medium text-primary opacity-0 group-hover:opacity-100 transition-opacity">
                                    <span>Recomendación: {scenario.recommendedSystem}</span>
                                    <ArrowRight className="h-4 w-4" />
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </DialogContent>
        </Dialog>
    );
}
