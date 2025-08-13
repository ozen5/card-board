import React from 'react';
import { useDrop } from 'react-dnd';
import { type Card, ItemTypes, type DragItem } from '../types';
import CardComponent from './CardComponent';

interface BoardProps {
  cards: Card[];
  onUpdateCard: (card: Card) => void;
  onDeleteCard: (id: string) => void;
  onMoveCard: (id: string, x: number, y: number) => void;
}

const Board: React.FC<BoardProps> = ({ cards, onUpdateCard, onDeleteCard, onMoveCard }) => {
  const [, drop] = useDrop({
    accept: ItemTypes.CARD,
    drop: (item: DragItem, monitor) => {
      const delta = monitor.getDifferenceFromInitialOffset();
      if (delta) {
        const newX = Math.max(0, item.card.position.x + delta.x);
        const newY = Math.max(0, item.card.position.y + delta.y);
        onMoveCard(item.id, newX, newY);
      }
    },
  });

  return (
    <div ref={drop as any} className="board-container">
      {cards.map(card => (
        <CardComponent
          key={card.id}
          card={card}
          onUpdate={onUpdateCard}
          onDelete={onDeleteCard}
        />
      ))}
    </div>
  );
};

export default Board;