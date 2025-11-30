import React, { useState, useEffect } from 'react';
import axios from 'axios';
import EntryCard from './EntryCard';

function EntriesPage({ setCurrentPage, setEntryToEdit }) {
  const [entries, setEntries] = useState([]);
  const [viewMode, setViewMode] = useState('card');
  const [selectedTag, setSelectedTag] = useState('');
  
  // NEW: State to store the dynamic tags from DB
  const [availableTags, setAvailableTags] = useState([]);

  useEffect(() => {
    fetchEntries();
    fetchTags(); // <-- Fetch tags when page loads
  }, []);

  const fetchEntries = () => {
    axios.get('http://localhost:3001/api/entries')
      .then(response => {
        const processedEntries = response.data.map(entry => ({
          ...entry,
          tags: typeof entry.tags === 'string' ? entry.tags.split(',').map(t => t.trim().toLowerCase()) : []
        }));
        setEntries(processedEntries);
      })
      .catch(error => {
        console.error("There was an error fetching the entries!", error);
      });
  };

  // NEW: Function to get tags from backend
  const fetchTags = () => {
    axios.get('http://localhost:3001/api/entries/tags')
      .then(response => {
        setAvailableTags(response.data);
      })
      .catch(error => console.error("Error fetching tags:", error));
  };

  const handleEdit = (entry) => {
    setEntryToEdit(entry);
    setCurrentPage('add-entry');
  };
  
  const handleDelete = (idToDelete) => {
    if (window.confirm('Are you sure you want to delete this entry?')) {
      axios.delete(`http://localhost:3001/api/entries/${idToDelete}`)
        .then(response => {
          console.log(response.data.message);
          // Remove from UI
          setEntries(entries.filter(entry => entry.id !== idToDelete));
          // Re-fetch tags just in case
          fetchTags();
        })
        .catch(error => {
          console.error("There was an error deleting the entry!", error);
        });
    }
  };

  const filteredEntries = selectedTag 
    ? entries.filter(entry => entry.tags.includes(selectedTag)) 
    : entries;

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="welcome-header">Journal Entries</h1>
          <p className="welcome-text">Track your learning journey</p>
        </div>

        <div className="page-controls">
          <div className="view-buttons">
            <button 
                className={`btn ${viewMode === 'card' ? 'btn-primary' : 'btn-secondary'}`} 
                onClick={() => setViewMode('card')}
            >
                <i className="fas fa-th-large"></i> Cards
            </button>
            <button 
                className={`btn ${viewMode === 'list' ? 'btn-primary' : 'btn-secondary'}`} 
                onClick={() => setViewMode('list')}
            >
                <i className="fas fa-list"></i> List
            </button>
          </div>
          
          {/* DYNAMIC SELECT DROPDOWN */}
          <select 
            className="form-input"
            value={selectedTag} 
            onChange={e => setSelectedTag(e.target.value)}
          >
            <option value="">All Tags</option>
            
            {/* Map over the availableTags state */}
            {availableTags.map((tag, index) => (
              <option key={index} value={tag}>
                {/* Capitalize first letter for display (e.g., "react" -> "React") */}
                {tag.charAt(0).toUpperCase() + tag.slice(1)}
              </option>
            ))}
            
          </select>
        </div>
      </div>

      <div className={viewMode === 'card' ? 'entries-grid' : 'entries-list'}>
        {filteredEntries.length > 0 ? (
          filteredEntries.map(entry => (
            <EntryCard 
              key={entry.id} 
              entry={entry}
              onDelete={handleDelete}
              onEdit={handleEdit}
            />
          ))
        ) : (
          <div className="no-entries">
            <p>No entries found for this tag.</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default EntriesPage;