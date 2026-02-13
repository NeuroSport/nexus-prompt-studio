"use client";

import { useState, useEffect } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { PromptSystem } from "@/types";
import { PromptBuilder } from "@/components/forge/PromptBuilder";
import { SystemRecommender } from "@/components/forge/SystemRecommender";
import { PromptPreview } from "@/components/forge/PromptPreview";
import { SYSTEM_DESCRIPTIONS, SYSTEM_SCHEMAS } from "@/components/forge/system-schemas";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { CardDescription, CardTitle } from "@/components/ui/card";

import { Suspense } from "react";

function ForgeContent() {
    const searchParams = useSearchParams();
    const router = useRouter();

    // Default to ROCKET if no param
    const [system, setSystem] = useState<PromptSystem>("ROCKET");
    const [values, setValues] = useState<Record<string, string>>({});

    useEffect(() => {
        const sysParam = searchParams.get("system") as PromptSystem;
        if (sysParam && Object.keys(SYSTEM_SCHEMAS).includes(sysParam)) {
            setSystem(sysParam);
        }
    }, [searchParams]);

    const handleSystemChange = (newSystem: string) => {
        setSystem(newSystem as PromptSystem);
        // Optional: clear values on system switch? Let's keep them if keys match, otherwise clear usually best to avoid confusion
        setValues({});
        router.push(`/forge?system=${newSystem}`, { scroll: false });
    };

    const handleValueChange = (key: string, value: string) => {
        setValues(prev => ({ ...prev, [key]: value }));
    };

    return (
        <div className="h-[calc(100vh-100px)] flex flex-col space-y-6">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight bg-gradient-to-r from-orange-500 to-red-600 bg-clip-text text-transparent flex items-center gap-2">
                        La Forja <span className="text-foreground text-xl font-normal opacity-50">/ Generador</span>
                    </h1>
                    <p className="text-muted-foreground mt-1 max-w-2xl">
                        {SYSTEM_DESCRIPTIONS[system]}
                    </p>
                </div>

                <div className="flex flex-col gap-2 items-end">
                    <div className="w-[200px]">
                        <Select value={system} onValueChange={handleSystemChange}>
                            <SelectTrigger>
                                <SelectValue placeholder="Selecciona Sistema" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="ROCKET">🚀 ROCKET (Speed)</SelectItem>
                                <SelectItem value="CO-STAR">⭐ CO-STAR (Business)</SelectItem>
                                <SelectItem value="7-PILLARS">🎨 7-PILLARS (Visual)</SelectItem>
                                <SelectItem value="FRAMEWORK">🧠 FRAMEWORKS (Expert)</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                    <SystemRecommender onSelectSystem={handleSystemChange} />
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 flex-1 min-h-0">
                <div className="h-full min-h-[400px]">
                    <PromptBuilder system={system} values={values} onChange={handleValueChange} />
                </div>
                <div className="h-full min-h-[400px]">
                    <PromptPreview system={system} values={values} />
                </div>
            </div>
        </div>
    );
}

export default function ForgePage() {
    return (
        <Suspense fallback={<div>Cargando La Forja...</div>}>
            <ForgeContent />
        </Suspense>
    );
}
