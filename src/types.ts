export type ElementType = 'player_A' | 'player_B' | 'ball' | 'caddie' | 'cone';

export interface ElementPosition {
    id: string;
    x: number;
    y: number;
    rotation: number;
    label?: string;
    type: ElementType;
}

export interface Frame {
    id: number;
    elements: ElementPosition[];
}