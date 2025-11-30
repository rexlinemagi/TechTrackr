import React from 'react';

function ResourceCard({ resource, onToggleSave, onDelete }) {
  return (
    <div className="resource-card card">
      <div className="resource-card-header">
        <h3>{resource.title}</h3>
        <button className="save-btn" onClick={() => onToggleSave(resource.id, !resource.saved)}>
          <i className={resource.saved ? "fas fa-star" : "far fa-star"}></i>
        </button>
      </div>
      <div className="resource-card-tags">
        {(typeof resource.tags === 'string' ? resource.tags.split(',') : []).map(tag => tag && <span key={tag} className="tag">{tag.trim()}</span>)}
      </div>
      <div className="resource-card-footer">
        <span className="category-label">{resource.category}</span>
        <div className="resource-actions">
          <a href={resource.url} target="_blank" rel="noopener noreferrer">
            <i className="fas fa-external-link-alt"></i>
          </a>
          <button onClick={() => onDelete(resource.id)}>
            <i className="fas fa-trash"></i>
          </button>
        </div>
      </div>
    </div>
  );
}

export default ResourceCard;