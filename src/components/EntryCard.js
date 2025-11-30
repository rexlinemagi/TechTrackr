import React from 'react';

function EntryCard({ entry, onDelete, onEdit }) {
  const moodMap = {
    'frustrated': '😤', 'confused': '🤔', 'neutral': '😐', 'happy': '😊', 'excited': '😎'
  };

  return (
    <div className="entry-card card">
      <div className="entry-card-header">
        <h3>{entry.title}</h3>
        <span>{moodMap[entry.mood] || '😐'}</span>
      </div>
      <p className="entry-card-description">{entry.description.substring(0, 100)}...</p>
      <div className="entry-card-tags">
        {entry.tags.map(tag => <span key={tag} className="tag">{tag}</span>)}
      </div>
      
      <div className="entry-card-footer">
        <span>{new Date(entry.entry_date).toLocaleDateString()}</span>
        <div className="entry-actions">
          <button className="entry-action-btn" onClick={() => onEdit(entry)}>
            <i className="fas fa-edit"></i>
          </button>
          <button className="entry-action-btn delete" onClick={() => onDelete(entry.id)}>
            <i className="fas fa-trash"></i>
          </button>
        </div>
      </div>
    </div>
  );
}

export default EntryCard;