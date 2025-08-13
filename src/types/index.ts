export interface Card {
    id: string;
    title: string;
    description: string;
    icon: string;
    position: {
        x: number;
        y: number;
    };
}

export interface BoardState {
    cards: Card[];
}

export interface DragItem {
    type: string;
    id: string;
    card: Card;
}

export const ItemTypes = {
    CARD: 'card'
} as const;

export const AVAILABLE_ICONS = [
    'document',
    'folder',
    'user',
    'cog',
    'star',
    'heart',
    'info-sign',
    'warning-sign',
    'error',
    'tick',
    'cross',
    'plus',
    'minus',
    'search',
    'edit',
    'trash',
    'download',
    'upload',
    'calendar',
    'time',
    'map-marker',
    'phone',
    'envelope',
    'globe',
    'home',
    'office'
] as const;