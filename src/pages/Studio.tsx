import { useState } from 'react';
import { DndContext, DragOverlay, type DragEndEvent } from '@dnd-kit/core';
import { StudioSidebar, TOOLS } from '../components/studio/Sidebar';
import { StudioCanvas } from '../components/studio/Canvas';
import { StudioConfig } from '../components/studio/Config';
import { type CanvasBlock } from '../types/studio';
import { Button } from '../components/ui/Button';
import { UploadCloud } from 'lucide-react';
import { Link } from 'react-router-dom';

export const Studio = () => {
    const [blocks, setBlocks] = useState<CanvasBlock[]>([]);
    const [activeDragId, setActiveDragId] = useState<string | null>(null);
    const [selectedBlockId, setSelectedBlockId] = useState<string | null>(null);

    const handleDragStart = (event: any) => {
        setActiveDragId(event.active.id);
    };

    const handleDragEnd = (event: DragEndEvent) => {
        setActiveDragId(null);
        const { active, over } = event;

        if (over && over.id === 'canvas-drop-zone') {
            // Add new block
            const defId = active.id as string;
            const def = TOOLS.find(t => t.id === defId);

            if (def) {
                const newBlock: CanvasBlock = {
                    id: `${defId}_${Date.now()}`,
                    defId: def.id,
                    label: def.label,
                    status: 'incomplete'
                };
                setBlocks([...blocks, newBlock]);
                setSelectedBlockId(newBlock.id);
            }
        }
    };

    const handleUpdateBlock = (id: string, updates: Partial<CanvasBlock>) => {
        setBlocks(blocks.map(b => b.id === id ? { ...b, ...updates } : b));
    };

    const activeTool = activeDragId ? TOOLS.find(t => t.id === activeDragId) : null;

    return (
        <DndContext onDragStart={handleDragStart} onDragEnd={handleDragEnd}>
            <div className="flex flex-col h-[calc(100vh-64px)]">
                {/* Toolbar */}
                <div className="h-14 border-b border-military-700 bg-military-800 flex items-center justify-between px-6">
                    <div className="flex items-center gap-4">
                        <h1 className="font-display font-bold text-lg text-white">APP COMPOSER</h1>
                        <span className="px-2 py-0.5 rounded text-[10px] bg-yellow-500/20 text-yellow-500 border border-yellow-500/30 uppercase">Draft Mode</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <Link to="/generating">
                            <Button icon={UploadCloud} className="shadow-glow" disabled={blocks.length === 0}>
                                Deploy Application
                            </Button>
                        </Link>
                    </div>
                </div>

                <div className="flex-1 flex overflow-hidden">
                    <StudioSidebar />
                    <StudioCanvas
                        blocks={blocks}
                        onSelectBlock={setSelectedBlockId}
                        selectedId={selectedBlockId}
                    />
                    <StudioConfig
                        selectedBlockId={selectedBlockId}
                        blocks={blocks}
                        onUpdateBlock={handleUpdateBlock}
                    />
                </div>

                <DragOverlay>
                    {activeTool ? (
                        <div className="p-3 rounded border border-radar-500 bg-military-800 text-radar-500 shadow-glow opacity-90 w-64">
                            <div className="flex items-center gap-3">
                                <activeTool.icon size={18} />
                                <span className="font-bold">{activeTool.label}</span>
                            </div>
                        </div>
                    ) : null}
                </DragOverlay>
            </div>
        </DndContext>
    );
};
