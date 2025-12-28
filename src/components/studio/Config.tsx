import { type CanvasBlock } from '../../types/studio';
import { TOOLS } from './Sidebar';
import { Button } from '../ui/Button';
import { Save } from 'lucide-react';

interface ConfigPanelProps {
    selectedBlockId: string | null;
    blocks: CanvasBlock[];
    onUpdateBlock: (id: string, updates: Partial<CanvasBlock>) => void;
}

export const StudioConfig = ({ selectedBlockId, blocks }: ConfigPanelProps) => {
    const block = blocks.find(b => b.id === selectedBlockId);
    const def = block ? TOOLS.find(t => t.id === block.defId) : null;

    if (!block || !def) {
        return (
            <div className="w-80 border-l border-military-700 bg-military-900/50 flex flex-col items-center justify-center text-military-500 p-8 text-center">
                <p>Select a block to configure its properties</p>
            </div>
        );
    }

    return (
        <div className="w-80 border-l border-military-700 bg-military-900/50 flex flex-col">
            <div className="p-4 border-b border-military-700">
                <h2 className="text-sm font-display font-bold text-white tracking-wider flex items-center gap-2">
                    <def.icon size={16} className="text-radar-500" />
                    CONFIGURE: {def.label.toUpperCase()}
                </h2>
            </div>

            <div className="p-6 space-y-6 flex-1 overflow-y-auto">
                <div className="space-y-2">
                    <label className="text-xs font-mono text-military-400 uppercase">Block ID</label>
                    <div className="p-2 bg-military-950 border border-military-700 rounded text-xs font-mono text-military-500">
                        {block.id}
                    </div>
                </div>

                <div className="space-y-2">
                    <label className="text-xs font-mono text-military-400 uppercase">Input Source</label>
                    <select className="w-full bg-military-950 border border-military-600 rounded px-3 py-2 text-sm text-white focus:border-radar-500 focus:outline-none">
                        <option>HQ_Main_Database</option>
                        <option>Local_Convoy_Relay</option>
                        <option>Satellite_Feed_V4</option>
                    </select>
                </div>

                {def.type === 'trigger' && (
                    <div className="p-3 border border-radar-500/30 bg-radar-500/5 rounded text-xs text-radar-200">
                        This block initiates the readiness workflow. Requires Level 3 Auth.
                    </div>
                )}

                <div className="space-y-2">
                    <label className="flex items-center gap-2 text-sm text-white cursor-pointer">
                        <input type="checkbox" className="rounded border-military-600 bg-military-950 checked:bg-radar-500" defaultChecked />
                        Enable Audit Logging
                    </label>
                    <label className="flex items-center gap-2 text-sm text-white cursor-pointer">
                        <input type="checkbox" className="rounded border-military-600 bg-military-950 checked:bg-radar-500" />
                        Require Supervisor Approval
                    </label>
                </div>
            </div>

            <div className="p-4 border-t border-military-700 bg-military-900">
                <Button className="w-full" icon={Save}>Save Configuration</Button>
            </div>
        </div>
    );
};
