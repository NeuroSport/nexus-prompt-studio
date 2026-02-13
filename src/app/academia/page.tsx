"use client";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { GlossaryTab } from "./GlossaryTab";
import { FrameworksTab } from "./FrameworksTab";
import { SystemGuideTab } from "./SystemGuideTab";
import { StructureTab } from "./StructureTab";
import { RolesTab } from "./RolesTab";

export default function AcademiaPage() {
    return (
        <div className="space-y-6 h-[calc(100vh-100px)] flex flex-col">
            <div className="flex flex-col gap-2">
                <h1 className="text-3xl font-bold tracking-tight">Academia Nexus</h1>
                <p className="text-muted-foreground">Base de conocimiento y estándares de Ingeniería de Prompts.</p>
            </div>

            <Tabs defaultValue="frameworks" className="flex-1 flex flex-col min-h-0">
                <TabsList className="grid w-full grid-cols-2 lg:grid-cols-5 h-auto">
                    <TabsTrigger value="frameworks">🧠 Marcos de Trabajo</TabsTrigger>
                    <TabsTrigger value="systems">⚙️ Guía Sistemas</TabsTrigger>
                    <TabsTrigger value="structure">🏗️ Anatomía</TabsTrigger>
                    <TabsTrigger value="glossary">📖 Glosario</TabsTrigger>
                    <TabsTrigger value="roles">👥 Roles Expertos</TabsTrigger>
                </TabsList>

                <TabsContent value="frameworks" className="flex-1 min-h-0 bg-card border rounded-lg p-0 overflow-hidden">
                    <FrameworksTab />
                </TabsContent>

                <TabsContent value="systems" className="flex-1 min-h-0 bg-card border rounded-lg p-0 overflow-hidden">
                    <SystemGuideTab />
                </TabsContent>

                <TabsContent value="structure" className="flex-1 min-h-0 bg-card border rounded-lg p-0 overflow-hidden">
                    <StructureTab />
                </TabsContent>

                <TabsContent value="glossary" className="flex-1 min-h-0 bg-card border rounded-lg p-0 overflow-hidden">
                    <GlossaryTab />
                </TabsContent>

                <TabsContent value="roles" className="flex-1 min-h-0 bg-card border rounded-lg p-0 overflow-hidden">
                    <RolesTab />
                </TabsContent>
            </Tabs>
        </div>
    );
}
