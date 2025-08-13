import { v4 as uuidv4 } from 'uuid';
import type { Card } from '../types';

export const createNewCard = (x: number = 100, y: number = 100): Card => ({
    id: uuidv4(),
    title: 'Новая карточка',
    description: 'Описание карточки',
    icon: 'document',
    position: { x, y }
});

export const exportCards = (cards: Card[]): void => {
    const dataStr = JSON.stringify(cards, null, 2);
    const dataUri = 'data:application/json;charset=utf-8,' + encodeURIComponent(dataStr);

    const exportFileDefaultName = `cards-${new Date().toISOString().split('T')[0]}.json`;

    const linkElement = document.createElement('a');
    linkElement.setAttribute('href', dataUri);
    linkElement.setAttribute('download', exportFileDefaultName);
    linkElement.click();
};

export const importCards = (file: File): Promise<Card[]> => {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = (e) => {
            try {
                const result = e.target?.result as string;
                const cards = JSON.parse(result) as Card[];

                const validCards = cards.filter(card =>
                    card.id &&
                    card.title &&
                    card.description &&
                    card.icon &&
                    card.position &&
                    typeof card.position.x === 'number' &&
                    typeof card.position.y === 'number'
                );

                resolve(validCards);
            } catch (error) {
                reject(new Error('Неверный формат файла'));
            }
        };
        reader.onerror = () => reject(new Error('Ошибка чтения файла'));
        reader.readAsText(file);
    });
};