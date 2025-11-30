import React, { useState, useEffect } from 'react';
import axios from 'axios';

function AddEntryPage({ setCurrentPage, entryToEdit, setEntryToEdit }) {
  const [formData, setFormData] = useState({
    title: '', entry_date: '', description: '', tags: '', mood: '', techStack: ''
  });

  useEffect(() => {
    if (entryToEdit) {
      setFormData({
        title: entryToEdit.title,
        entry_date: new Date(entryToEdit.entry_date).toISOString().slice(0, 10),
        description: entryToEdit.description,
        tags: Array.isArray(entryToEdit.tags) ? entryToEdit.tags.join(', ') : entryToEdit.tags,
        mood: entryToEdit.mood,
        techStack: entryToEdit.techStack
      });
    } else {
      setFormData({
        title: '', entry_date: new Date().toISOString().slice(0, 10), description: '', tags: '', mood: '', techStack: ''
      });
    }
  }, [entryToEdit]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name === 'date' ? 'entry_date' : name]: value
    });
  };

  const handleMoodChange = (newMood) => {
    setFormData({ ...formData, mood: newMood });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const submissionData = { ...formData, tags: formData.tags };

    if (entryToEdit) {
      axios.put(`http://localhost:3001/api/entries/${entryToEdit.id}`, submissionData)
        .then(response => {
          alert('Entry Updated!');
          setEntryToEdit(null);
          setCurrentPage('entries');
        })
        .catch(error => console.error("Error updating entry!", error));
    } else {
      axios.post('http://localhost:3001/api/entries', submissionData)
        .then(response => {
          alert('Entry Saved!');
          setCurrentPage('entries');
        })
        .catch(error => console.error("Error creating entry!", error));
    }
  };

  return (
    <div>
      <div className="page-header">
        {/* Change the title based on the mode! */}
        <h1 className="welcome-header">{entryToEdit ? 'Edit Entry' : 'Add New Entry'}</h1>
        {/* ... */}
      </div>
      
      <div className="card">
        <form onSubmit={handleSubmit} className="add-entry-form">
          <div className="form-grid">
            <div>
              <label>Title *</label>
              <input type="text" name="title" value={formData.title} onChange={handleChange} className="form-input" placeholder="What did you learn today?" required />
            </div>
            <div>
              <label>Date</label>
              <input type="date" name="entry_date" value={formData.entry_date} onChange={handleChange} className="form-input" required />
            </div>
          </div>
          <div>
            <label>Description *</label>
            <textarea name="description" value={formData.description} onChange={handleChange} className="form-input" placeholder="Describe your learning experience..." required></textarea>
          </div>
          
          <div>
            <label>Tags</label>
            <input type="text" name="tags" value={formData.tags} onChange={handleChange} className="form-input" placeholder="frontend, beginner, tutorial" />
          </div>

          <div>
            <label>How are you feeling about this learning?</label>
            <div className="mood-picker">
              <span className={formData.mood === 'frustrated' ? 'selected' : ''} onClick={() => handleMoodChange('frustrated')}>😤</span>
              <span className={formData.mood === 'confused' ? 'selected' : ''} onClick={() => handleMoodChange('confused')}>🤔</span>
              <span className={formData.mood === 'neutral' ? 'selected' : ''} onClick={() => handleMoodChange('neutral')}>😐</span>
              <span className={formData.mood === 'happy' ? 'selected' : ''} onClick={() => handleMoodChange('happy')}>😊</span>
              <span className={formData.mood === 'excited' ? 'selected' : ''} onClick={() => handleMoodChange('excited')}>😎</span>
            </div>
          </div>
          
          <div className="form-actions">
            <button type="submit" className="btn-primary">
              <i className="fas fa-save"></i> Save Entry
            </button>
            <button type="reset" className="btn-secondary" onClick={() => setFormData({title: '', date: '', description: '', tags: '', mood: ''})}>
              <i className="fas fa-undo"></i> Reset
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default AddEntryPage;