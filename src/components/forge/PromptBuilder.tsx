"use client";

import { useState } from "react";
import { SYSTEM_SCHEMAS } from "./system-schemas";
import { PromptSystem } from "@/types";
import { FRAMEWORKS } from "@/data/frameworks";
import { MAGIC_TEMPLATES } from "@/data/wizard-data";
import { PromptAuditor } from "./PromptAuditor";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { HelpCircle, BookOpen, Sparkles, Box } from "lucide-react";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { usePromptStore } from "@/store/usePromptStore";
import { Badge } from "@/components/ui/badge";

export interface PromptBuilderProps {
    system: PromptSystem;
    values: Record<string, string>;
    onChange: (key: string, value: string) => void;
}

export function PromptBuilder({ system, values, onChange }: PromptBuilderProps) {
    const skills = usePromptStore(state => state.skills);
    let fields = SYSTEM_SCHEMAS[system] || [];
    let currentFramework = null;

    if (system === 'FRAMEWORK') {
        const fwId = values.frameworkId || FRAMEWORKS[0].id;
        currentFramework = FRAMEWORKS.find(f => f.id === fwId) || FRAMEWORKS[0];
        fields = currentFramework.fields;

        // Ensure frameworkId is set if missing
        if (!values.frameworkId) {
            // Defer update to avoid render cycle warning
            setTimeout(() => onChange('frameworkId', FRAMEWORKS[0].id), 0);
        }
    }

    const availableTemplates = MAGIC_TEMPLATES[system] || {};
    const hasTemplates = Object.keys(availableTemplates).length > 0;

    const handleMagicFill = (templateName: string) => {
        const template = availableTemplates[templateName];
        if (template) {
            Object.entries(template).forEach(([key, value]) => {
                onChange(key, value);
            });
        }
    };

    return (
        <Card className="h-full border-muted/60 flex flex-col">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <div className="space-y-1">
                    <CardTitle>Constructor de Prompt</CardTitle>
                    <CardDescription>
                        {system === 'FRAMEWORK'
                            ? "Selecciona un marco de trabajo y rellena los datos."
                            : "Rellena los campos para generar tu prompt optimizado."}
                    </CardDescription>
                </div>
                {hasTemplates && (
                    <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                            <Button variant="secondary" size="sm" className="gap-2 text-indigo-400 bg-indigo-500/10 hover:bg-indigo-500/20 border-indigo-500/20">
                                <Sparkles className="h-4 w-4" />
                                <span>Magic Fill</span>
                            </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end" className="bg-popover text-popover-foreground">
                            {Object.keys(availableTemplates).map((templateName) => (
                                <DropdownMenuItem key={templateName} onClick={() => handleMagicFill(templateName)} className="cursor-pointer focus:bg-accent focus:text-accent-foreground">
                                    Plantilla: {templateName}
                                </DropdownMenuItem>
                            ))}
                        </DropdownMenuContent>
                    </DropdownMenu>
                )}
            </CardHeader>
            <CardContent className="flex-1 overflow-y-auto pr-2 space-y-6">

                {system === 'FRAMEWORK' && (
                    <div className="space-y-2">
                        <Label>Seleccionar Marco de Trabajo</Label>
                        <Select
                            value={values.frameworkId || FRAMEWORKS[0].id}
                            onValueChange={(val) => onChange('frameworkId', val)}
                        >
                            <SelectTrigger>
                                <SelectValue placeholder="Selecciona un marco" />
                            </SelectTrigger>
                            <SelectContent className="max-h-[300px]">
                                {FRAMEWORKS.map(fw => (
                                    <SelectItem key={fw.id} value={fw.id}>
                                        {fw.label} <span className="text-muted-foreground text-xs ml-2">({fw.group})</span>
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>

                        {currentFramework && (
                            <div className="p-3 bg-muted/40 rounded-md border space-y-3">
                                <p className="text-sm text-balance text-muted-foreground">
                                    {currentFramework.description}
                                </p>
                                <Sheet>
                                    <SheetTrigger asChild>
                                        <Button variant="outline" size="sm" className="w-full gap-2">
                                            <BookOpen className="h-4 w-4" /> Ver Ficha Técnica
                                        </Button>
                                    </SheetTrigger>
                                    <SheetContent className="overflow-y-auto">
                                        <SheetHeader className="mb-6">
                                            <SheetTitle className="text-2xl text-primary">{currentFramework.label}</SheetTitle>
                                            <SheetDescription className="text-base">
                                                {currentFramework.description}
                                            </SheetDescription>
                                        </SheetHeader>

                                        <div className="space-y-6">
                                            <div>
                                                <h4 className="text-sm font-bold uppercase tracking-wider text-muted-foreground mb-2">Fórmula / Pasos</h4>
                                                <div className="bg-muted p-4 rounded-lg font-mono text-sm whitespace-pre-wrap border">
                                                    {currentFramework.formula}
                                                </div>
                                            </div>

                                            <div>
                                                <h4 className="text-sm font-bold uppercase tracking-wider text-muted-foreground mb-2">Campos Requeridos</h4>
                                                <ul className="space-y-2">
                                                    {currentFramework.fields.map(f => (
                                                        <li key={f.id} className="text-sm flex items-center gap-2">
                                                            <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                                                            <span className="font-medium">{f.label}</span>
                                                        </li>
                                                    ))}
                                                </ul>
                                            </div>
                                        </div>
                                    </SheetContent>
                                </Sheet>
                            </div>
                        )}
                    </div>
                )}

                {fields.map((field) => {
                    const Icon = field.icon;
                    return (
                        <div key={field.id} className="space-y-2">
                            <div className="flex items-center gap-2">
                                <Label htmlFor={field.id} className="text-sm font-medium flex items-center gap-2">
                                    {Icon && <Icon className="h-4 w-4 text-primary/70" />}
                                    {field.label}
                                </Label>
                                {field.tooltip && (
                                    <TooltipProvider>
                                        <Tooltip delayDuration={300}>
                                            <TooltipTrigger asChild>
                                                <div className="cursor-help text-muted-foreground hover:text-foreground ml-auto">
                                                    <HelpCircle className="h-4 w-4" />
                                                </div>
                                            </TooltipTrigger>
                                            <TooltipContent side="left" className="max-w-[300px] bg-popover text-popover-foreground border-border">
                                                <p>{field.tooltip}</p>
                                            </TooltipContent>
                                        </Tooltip>
                                    </TooltipProvider>
                                )}
                            </div>

                            {field.type === 'textarea' ? (
                                <Textarea
                                    id={field.id}
                                    placeholder={field.placeholder}
                                    value={values[field.id] || ''}
                                    onChange={(e) => onChange(field.id, e.target.value)}
                                    className="min-h-[100px] resize-y bg-muted/20 focus:bg-background transition-colors"
                                />
                            ) : (
                                <Input
                                    id={field.id}
                                    placeholder={field.placeholder}
                                    value={values[field.id] || ''}
                                    onChange={(e) => onChange(field.id, e.target.value)}
                                    className="bg-muted/20 focus:bg-background transition-colors"
                                    autoComplete="off"
                                />
                            )}
                        </div>
                    );
                })}

                <div className="pt-6 mt-4 border-t border-dashed space-y-4">

                    {/* Skills Selector */}
                    <div className="space-y-3">
                        <Label className="flex items-center gap-2">
                            <Box className="h-4 w-4 text-orange-500" />
                            Skills (Herramientas MCP)
                        </Label>
                        <div className="bg-muted/30 p-4 rounded-lg border flex flex-wrap gap-2">
                            {skills.length === 0 && (
                                <p className="text-xs text-muted-foreground italic">
                                    No hay skills definidas. Crea una en "Skill Studio".
                                </p>
                            )}
                            {skills.map(skill => {
                                const selectedSkills = values.connectedSkills ? values.connectedSkills.split(',') : [];
                                const isSelected = selectedSkills.includes(skill.id);
                                return (
                                    <Badge
                                        key={skill.id}
                                        variant={isSelected ? "default" : "outline"}
                                        className={`cursor-pointer transition-all ${isSelected ? 'bg-orange-500 hover:bg-orange-600' : 'hover:border-orange-500'}`}
                                        onClick={() => {
                                            let newSelected = [...selectedSkills];
                                            if (isSelected) {
                                                newSelected = newSelected.filter(id => id !== skill.id);
                                            } else {
                                                newSelected.push(skill.id);
                                            }
                                            onChange('connectedSkills', newSelected.join(','));
                                        }}
                                    >
                                        {skill.name}
                                    </Badge>
                                );
                            })}
                        </div>
                    </div>

                    <PromptAuditor system={system} values={values} />
                </div>
            </CardContent>
        </Card>
    );
}
