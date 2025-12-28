import { type LucideProps } from 'lucide-react';
import React from 'react';

export type LucideIcon = React.ComponentType<LucideProps>;

export type BlockType = 'trigger' | 'action' | 'condition' | 'data';

export interface BlockDefinition {
    id: string;
    type: BlockType;
    label: string;
    icon: LucideIcon;
    description: string;
}

export interface CanvasBlock {
    id: string;
    defId: string; // Ref to BlockDefinition
    label: string;
    status?: 'configured' | 'incomplete';
}
