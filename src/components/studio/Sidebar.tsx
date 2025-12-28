import { useDraggable } from '@dnd-kit/core';
import { type BlockDefinition } from '../../types/studio';
import { Box, Play, Database, GitBranch } from 'lucide-react';

export const TOOLS: BlockDefinition[] = [
    { id: 'trigger_convoy', type: 'trigger', label: 'Convoy Start', icon: Play, description: 'Triggers when mission starts' },
    { id: 'data_vehicle', type: 'data', label: 'Vehicle List', icon: Database, description: 'Connects to vehicle inventory' },
    { id: 'condition_readiness', type: 'condition', label: 'Check Readiness', icon: GitBranch, description: 'Verify unit status > 80%' },
    { id: 'action_deploy', type: 'action', label: 'Deploy Order', icon: Box, description: 'Issues digital mobilization order' },
];

export const StudioSidebar = () => {
    return (
        <div className="w-80 border-r border-military-700 bg-military-900/50 flex flex-col">
            <div className="p-4 border-b border-military-700">
                <h2 className="text-sm font-display font-bold text-white tracking-wider">COMPONENT LIBRARY</h2>
            </div>
            <div className="flex-1 overflow-y-auto p-4 space-y-3">
                {TOOLS.map((tool) => (
                    <DraggableTool key={tool.id} tool={tool} />
                ))}
            </div>
        </div>
    );
};

const DraggableTool = ({ tool }: { tool: BlockDefinition }) => {
    const { attributes, listeners, setNodeRef, transform } = useDraggable({
        id: tool.id,
        data: tool,
    });

    const style = transform ? {
        transform: `translate3d(${transform.x}px, ${transform.y}px, 0)`,
    } : undefined;

    return (
        <div
            ref={setNodeRef}
            style={style}
            {...listeners}
            {...attributes}
            className="p-3 rounded border border-military-600 bg-military-800 hover:border-radar-500 hover:bg-military-700 cursor-grab active:cursor-grabbing group transition-colors"
        >
            <div className="flex items-center gap-3">
                <div className="p-2 rounded bg-military-900 text-radar-500 group-hover:text-radar-400">
                    <tool.icon size={18} />
                </div>
                <div>
                    <div className="text-sm font-bold text-gray-200">{tool.label}</div>
                    <div className="text-[10px] text-gray-500 uppercase tracking-wide">{tool.type}</div>
                </div>
            </div>
        </div>
    );
};
