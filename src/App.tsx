import React, { useState } from 'react';
import type { Card } from './types';
import Board from './components/Board';
import Toolbar from './components/ToolBar';

const App: React.FC = () => {
  const [cards, setCards] = useState<Card[]>([]);

  const handleAddCard = (card: Card) => {
    setCards(prev => [...prev, card]);
  };

  const handleUpdateCard = (updatedCard: Card) => {
    setCards(prev => prev.map(card => 
      card.id === updatedCard.id ? updatedCard : card
    ));
  };

  const handleDeleteCard = (id: string) => {
    setCards(prev => prev.filter(card => card.id !== id));
  };

  const handleMoveCard = (id: string, x: number, y: number) => {
    setCards(prev => prev.map(card =>
      card.id === id 
        ? { ...card, position: { x, y } }
        : card
    ));
  };

  const handleImportCards = (importedCards: Card[]) => {
    setCards(importedCards);
  };

  return (
    <div className="app">
      <Toolbar 
        cards={cards}
        onAddCard={handleAddCard}
        onImportCards={handleImportCards}
      />
      <Board 
        cards={cards}
        onUpdateCard={handleUpdateCard}
        onDeleteCard={handleDeleteCard}
        onMoveCard={handleMoveCard}
      />
    </div>
  );
};

export default App;