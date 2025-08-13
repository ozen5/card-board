import React, { useRef } from 'react';
import type { Card } from '../types';
import { createNewCard, exportCards, importCards } from '../utils/cardUtils';

interface ToolbarProps {
  cards: Card[];
  onAddCard: (card: Card) => void;
  onImportCards: (cards: Card[]) => void;
}

const Toolbar: React.FC<ToolbarProps> = ({ cards, onAddCard, onImportCards }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleAddCard = () => {
    const newCard = createNewCard(
      Math.random() * 400 + 100,
      Math.random() * 400 + 100
    );
    onAddCard(newCard);
  };

  const handleExport = () => {
    if (cards.length === 0) {
      alert('Нет карточек для экспорта');
      return;
    }
    exportCards(cards);
  };

  const handleImportClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      try {
        const importedCards = await importCards(file);
        onImportCards(importedCards);
        alert(`Импортировано ${importedCards.length} карточек`);
      } catch (error) {
        alert(`Ошибка импорта: ${error instanceof Error ? error.message : 'Неизвестная ошибка'}`);
      }
      // Очищаем input для возможности повторного выбора того же файла
      event.target.value = '';
    }
  };

  return (
    <div className="toolbar">
      <button className="btn btn-primary" onClick={handleAddCard}>
        ➕ Добавить карточку
      </button>
      <button className="btn" onClick={handleExport}>
        📤 Экспорт ({cards.length})
      </button>
      <button className="btn" onClick={handleImportClick}>
        📥 Импорт
      </button>
      <input
        ref={fileInputRef}
        type="file"
        accept=".json"
        onChange={handleFileChange}
        style={{ display: 'none' }}
      />
      <div className="toolbar-info">
        Карточек на доске: {cards.length}
      </div>
    </div>
  );
};

export default Toolbar;