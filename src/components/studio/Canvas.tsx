import { useDroppable } from '@dnd-kit/core';
import { type CanvasBlock } from '../../types/studio';
import { cn } from '../../lib/utils';
import { TOOLS } from './Sidebar';

interface StudioCanvasProps {
    blocks: CanvasBlock[];
    onSelectBlock: (id: string) => void;
    selectedId: string | null;
}

export const StudioCanvas = ({ blocks, onSelectBlock, selectedId }: StudioCanvasProps) => {
    const { setNodeRef, isOver } = useDroppable({
        id: 'canvas-drop-zone',
    });

    return (
        <div className="flex-1 bg-military-950 relative overflow-hidden flex flex-col">
            {/* Grid Background */}
            <div className="absolute inset-0 pointer-events-none opacity-20 bg-[linear-gradient(#1F2923_1px,transparent_1px),linear-gradient(90deg,#1F2923_1px,transparent_1px)] bg-[size:20px_20px]" />

            <div className="p-4 border-b border-military-700 bg-military-900/30 flex justify-between items-center z-10">
                <h2 className="text-sm font-display font-bold text-white tracking-wider">WORKFLOW CANVAS</h2>
                <div className="text-xs text-military-400">Drag components here to build workflow</div>
            </div>

            <div
                ref={setNodeRef}
                className={cn(
                    "flex-1 p-8 overflow-y-auto space-y-4 transition-colors relative z-0",
                    isOver ? "bg-radar-900/5 ring-2 ring-inset ring-radar-500/20" : ""
                )}
            >
                {blocks.length === 0 && (
                    <div className="h-full flex flex-col items-center justify-center text-military-500 border-2 border-dashed border-military-700 rounded-lg">
                        <div className="text-lg">Canvas Empty</div>
                        <div className="text-sm">Drop elements from the sidebar</div>
                    </div>
                )}

                {blocks.map((block, index) => {
                    const def = TOOLS.find(t => t.id === block.defId);
                    if (!def) return null;

                    const isSelected = selectedId === block.id;

                    return (
                        <div
                            key={block.id}
                            onClick={() => onSelectBlock(block.id)}
                            className={cn(
                                "p-4 rounded-lg border-2 bg-military-900 cursor-pointer relative group transition-all",
                                isSelected
                                    ? "border-radar-500 shadow-[0_0_15px_rgba(45,255,122,0.15)]"
                                    : "border-military-600 hover:border-military-500"
                            )}
                        >
                            {/* Connecting Line (visual only for vertical stack) */}
                            {index < blocks.length - 1 && (
                                <div className="absolute left-1/2 -bottom-6 w-0.5 h-6 bg-military-600 -translate-x-1/2 z-[-1]" />
                            )}

                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-4">
                                    <div className={cn(
                                        "p-2 rounded bg-military-800",
                                        isSelected ? "text-radar-500" : "text-military-400"
                                    )}>
                                        <def.icon size={20} />
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-white text-sm">{def.label}</h3>
                                        <p className="text-xs text-military-400">{def.description}</p>
                                    </div>
                                </div>

                                <div className={cn(
                                    "w-2 h-2 rounded-full",
                                    block.status === 'configured' ? "bg-radar-500 shadow-glow" : "bg-yellow-500/50"
                                )} />
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};
