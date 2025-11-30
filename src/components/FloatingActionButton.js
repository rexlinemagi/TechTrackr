import React from 'react';

function FloatingActionButton({ setCurrentPage }) {
  return (
    <button className="floating-action-btn" onClick={() => setCurrentPage('add-entry')}>
      <i className="fas fa-plus"></i>
    </button>
  );
}

export default FloatingActionButton;