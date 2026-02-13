"use client";

import React, { useState, useCallback } from 'react';
import {
    ReactFlow,
    addEdge,
    MiniMap,
    Controls,
    Background,
    useNodesState,
    useEdgesState,
    Node,
    Edge,
    Connection,
    BackgroundVariant
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import { PromptNode, SkillNode, InputNode, OutputNode } from '@/components/visual/CustomNodes';
import { Button } from '@/components/ui/button';
import { Plus, Wand2, Save } from 'lucide-react';
import { toast } from 'sonner';

// Define Node Types
const nodeTypes = {
    promptNode: PromptNode,
    skillNode: SkillNode,
    inputNode: InputNode,
    outputNode: OutputNode,
};

// Initial Data
const initialNodes: Node[] = [
    { id: '1', type: 'inputNode', position: { x: 250, y: 5 }, data: { label: 'User Input' } },
    { id: '2', type: 'promptNode', position: { x: 100, y: 150 }, data: { label: 'Analista de Datos', role: 'Data Analyst', system: 'CO-STAR' } },
    { id: '3', type: 'skillNode', position: { x: 400, y: 150 }, data: { label: 'Leer CSV', schema: { name: 'read_csv' } } },
];

const initialEdges: Edge[] = [
    { id: 'e1-2', source: '1', target: '2', animated: true },
];

export default function VisualBuilderPage() {
    const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
    const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);

    const onConnect = useCallback((params: Connection) => setEdges((eds) => addEdge(params, eds)), [setEdges]);

    // Simplified Add Node (In reality this would be Drag & Drop or a Modal)
    const addNode = (type: string) => {
        const id = Math.random().toString();
        const newNode: Node = {
            id,
            type: type === 'prompt' ? 'promptNode' : type === 'skill' ? 'skillNode' : 'outputNode',
            position: { x: Math.random() * 400, y: Math.random() * 400 },
            data: {
                label: type === 'prompt' ? 'Nuevo Prompt' : type === 'skill' ? 'Nueva Skill' : 'Salida',
                role: type === 'prompt' ? 'Asistente' : undefined
            },
        };
        setNodes((nds) => nds.concat(newNode));
    };

    return (
        <div className="h-[calc(100vh-64px)] w-full bg-slate-50 dark:bg-slate-900 flex flex-col">
            {/* Toolbar */}
            <div className="h-16 border-b bg-background px-6 flex items-center justify-between">
                <div className="flex items-center gap-4">
                    <h1 className="text-xl font-bold flex items-center gap-2">
                        <Wand2 className="h-6 w-6 text-indigo-500" />
                        Lienzo de Agentes
                    </h1>
                    <div className="flex gap-2">
                        <Button variant="outline" size="sm" onClick={() => addNode('prompt')}>
                            <Plus className="w-4 h-4 mr-1" /> Prompt
                        </Button>
                        <Button variant="outline" size="sm" onClick={() => addNode('skill')}>
                            <Plus className="w-4 h-4 mr-1" /> Skill
                        </Button>
                        <Button variant="outline" size="sm" onClick={() => addNode('output')}>
                            <Plus className="w-4 h-4 mr-1" /> Output
                        </Button>
                    </div>
                </div>

                <Button onClick={() => toast.success("Flujo guardado correctamente")}>
                    <Save className="w-4 h-4 mr-2" />
                    Guardar Flujo
                </Button>
            </div>

            {/* Canvas */}
            <div className="flex-1 w-full bg-background">
                <ReactFlow
                    nodes={nodes}
                    edges={edges}
                    onNodesChange={onNodesChange}
                    onEdgesChange={onEdgesChange}
                    onConnect={onConnect}
                    nodeTypes={nodeTypes}
                    fitView
                    className="bg-background"
                >
                    <Controls />
                    <MiniMap />
                    <Background variant={BackgroundVariant.Dots} gap={12} size={1} />
                </ReactFlow>
            </div>
        </div>
    );
}
