import React, { memo } from 'react';
import { Handle, Position } from '@xyflow/react';
import { Lightbulb, Wrench, Play, FileText, Settings, Rocket } from 'lucide-react';

// --- PROMPT NODE ---
export const PromptNode = memo(({ data }: any) => {
    return (
        <div className="min-w-[200px] shadow-lg rounded-md border-2 border-indigo-500 bg-card overflow-hidden">
            <div className="bg-indigo-500 p-2 flex items-center gap-2 text-white">
                <Rocket className="w-4 h-4" />
                <span className="font-bold text-sm">Prompt Agent</span>
            </div>
            <div className="p-3">
                <div className="text-sm font-medium mb-1 text-card-foreground">{data.label}</div>
                <div className="text-xs text-muted-foreground">{data.role || "Sin rol definido"}</div>
                <div className="mt-2 text-xs bg-indigo-50 text-indigo-700 px-2 py-1 rounded inline-block">
                    {data.system || "GENERIC"}
                </div>
            </div>

            <Handle type="target" position={Position.Top} className="w-3 h-3 !bg-indigo-500" />
            <Handle type="source" position={Position.Bottom} className="w-3 h-3 !bg-indigo-500" />
        </div>
    );
});

// --- SKILL NODE ---
export const SkillNode = memo(({ data }: any) => {
    return (
        <div className="min-w-[180px] shadow-lg rounded-md border-2 border-emerald-500 bg-card overflow-hidden">
            <div className="bg-emerald-500 p-2 flex items-center gap-2 text-white">
                <Wrench className="w-4 h-4" />
                <span className="font-bold text-sm">Skill / Tool</span>
            </div>
            <div className="p-3">
                <div className="text-sm font-medium mb-1 text-card-foreground">{data.label}</div>
                <div className="text-xs text-muted-foreground font-mono">{data.schema?.name || "function"}</div>
            </div>

            <Handle type="target" position={Position.Top} className="w-3 h-3 !bg-emerald-500" />
            <Handle type="source" position={Position.Bottom} className="w-3 h-3 !bg-emerald-500" />
        </div>
    );
});

// --- INPUT NODE ---
export const InputNode = memo(({ data }: any) => {
    return (
        <div className="min-w-[150px] shadow-md rounded-full border border-border bg-card px-4 py-2 flex items-center gap-2">
            <Play className="w-4 h-4 text-muted-foreground" />
            <span className="text-sm font-bold text-card-foreground">Start / Input</span>
            <Handle type="source" position={Position.Bottom} className="w-3 h-3 !bg-muted-foreground" />
        </div>
    );
});

// --- OUTPUT NODE ---
export const OutputNode = memo(({ data }: any) => {
    return (
        <div className="min-w-[150px] shadow-md rounded-md border border-border bg-card px-4 py-3">
            <div className="flex items-center gap-2 mb-1">
                <FileText className="w-4 h-4 text-card-foreground" />
                <span className="text-sm font-bold text-card-foreground">Output Log</span>
            </div>
            <div className="text-xs text-muted-foreground">Muestra el resultado final</div>
            <Handle type="target" position={Position.Top} className="w-3 h-3 !bg-muted-foreground" />
        </div>
    );
});
