import React, { useState } from 'react';
import { useDrag } from 'react-dnd';
import { type Card, ItemTypes, AVAILABLE_ICONS } from '../types';

interface CardComponentProps {
  card: Card;
  onUpdate: (card: Card) => void;
  onDelete: (id: string) => void;
}

const CardComponent: React.FC<CardComponentProps> = ({ card, onUpdate, onDelete }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editForm, setEditForm] = useState({
    title: card.title,
    description: card.description,
    icon: card.icon
  });

  const [{ isDragging }, drag] = useDrag({
    type: ItemTypes.CARD,
    item: { type: ItemTypes.CARD, id: card.id, card },
    collect: (monitor) => ({
      isDragging: monitor.isDragging(),
    }),
  });

  const handleSave = () => {
    onUpdate({
      ...card,
      ...editForm
    });
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditForm({
      title: card.title,
      description: card.description,
      icon: card.icon
    });
    setIsEditing(false);
  };

  if (isEditing) {
    return (
      <div 
        className="card"
        style={{ left: card.position.x, top: card.position.y }}
      >
        <div className="card-edit-form">
          <input
            type="text"
            value={editForm.title}
            onChange={(e) => setEditForm({...editForm, title: e.target.value})}
            className="input"
            placeholder="Заголовок"
            style={{ width: '100%', marginBottom: '8px' }}
          />
          
          <select
            value={editForm.icon}
            onChange={(e) => setEditForm({...editForm, icon: e.target.value})}
            className="select"
            style={{ width: '100%', marginBottom: '8px' }}
          >
            {AVAILABLE_ICONS.map(icon => (
              <option key={icon} value={icon}>{icon}</option>
            ))}
          </select>

          <textarea
            value={editForm.description}
            onChange={(e) => setEditForm({...editForm, description: e.target.value})}
            className="textarea"
            placeholder="Описание"
            style={{ width: '100%', marginBottom: '8px' }}
          />

          <div className="card-actions">
            <button className="btn btn-primary" onClick={handleSave}>
              Сохранить
            </button>
            <button className="btn" onClick={handleCancel}>
              Отмена
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div 
      ref={drag as any}
      className={`card ${isDragging ? 'dragging' : ''}`}
      style={{ left: card.position.x, top: card.position.y }}
    >
      <div className="card-header">
        <span className="card-icon">📄</span>
        <div className="card-title">{card.title}</div>
      </div>
      <div className="card-description">{card.description}</div>
      <div className="card-actions">
        <button className="btn" onClick={() => setIsEditing(true)}>
          Изменить
        </button>
        <button className="btn btn-danger" onClick={() => onDelete(card.id)}>
          Удалить
        </button>
      </div>
    </div>
  );
};

export default CardComponent;