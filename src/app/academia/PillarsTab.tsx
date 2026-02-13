import { ScrollArea } from "@/components/ui/scroll-area";
import { Lightbulb } from "lucide-react";

export function PillarsTab() {
    return (
        <ScrollArea className="h-full p-6">
            <div className="space-y-6 max-w-4xl mx-auto">
                <h2 className="text-2xl font-bold flex items-center gap-2"><Lightbulb className="h-6 w-6 text-yellow-500" /> Los 7 Pilares del Prompting Visual</h2>
                <p className="text-muted-foreground">Framework esencial para Midjourney, DALL-E y Stable Diffusion.</p>

                <div className="space-y-4">
                    {[
                        { title: "1. Sujeto", desc: "El protagonista. ¿Qué es? (Persona, animal, objeto, paisaje)." },
                        { title: "2. Medio", desc: "El material o técnica artística. (Fotografía, Óleo, 3D Render, Vector)." },
                        { title: "3. Entorno", desc: "El contexto espacial. (Interior, Exterior, Fantasía, Estudio)." },
                        { title: "4. Iluminación", desc: "La atmósfera lumínica. (Cinemática, Natural, Neón, Volumétrica)." },
                        { title: "5. Color", desc: "La paleta cromática. (Vibrante, Monocromo, Pastel, Vintage)." },
                        { title: "6. Composición", desc: "El encuadre y ángulo. (Plano cenital, Macro, Gran angular)." },
                        { title: "7. Emoción", desc: "El sentimiento que transmite. (Alegre, Tétrico, Sereno, Caótico)." },
                    ].map((pilar, i) => (
                        <div key={i} className="flex gap-4 p-4 border rounded-lg bg-muted/20">
                            <div className="font-bold text-lg min-w-[150px] text-cyan-500">{pilar.title}</div>
                            <div className="text-sm text-muted-foreground">{pilar.desc}</div>
                        </div>
                    ))}
                </div>
            </div>
        </ScrollArea>
    );
}
