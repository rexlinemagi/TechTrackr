import React, { useState } from 'react';

function AddResourceModal({ show, onClose, onAddResource }) {
  const [formData, setFormData] = useState({
    title: '',
    url: '',
    category: '',
    tags: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onAddResource({ ...formData, id: Date.now(), tags: formData.tags.split(',').map(t => t.trim()), saved: false });
    setFormData({ title: '', url: '', category: '', tags: '' });
    onClose();
  };

  if (!show) {
    return null;
  }

  return (
    <div className="modal" onClick={onClose}>
      <div className="card" onClick={e => e.stopPropagation()}>
        <h3 className="card-header">Add New Resource</h3>
        <form onSubmit={handleSubmit} className="add-entry-form">
          <div>
            <label>Title</label>
            <input type="text" name="title" value={formData.title} onChange={handleChange} className="form-input" placeholder="Resource title" required />
          </div>
          <div>
            <label>URL</label>
            <input type="url" name="url" value={formData.url} onChange={handleChange} className="form-input" placeholder="https://..." required />
          </div>
          <div>
            <label>Category</label>
            <select name="category" value={formData.category} onChange={handleChange} className="form-input" required>
              <option value="">Select category</option>
              <option value="tutorial">Tutorial</option>
              <option value="documentation">Documentation</option>
              <option value="video">Video</option>
              <option value="article">Article</option>
            </select>
          </div>
          <div>
            <label>Tags</label>
            <input type="text" name="tags" value={formData.tags} onChange={handleChange} className="form-input" placeholder="react, javascript, tutorial" />
          </div>
          <div className="form-actions">
            <button type="submit" className="btn-primary">Add Resource</button>
            <button type="button" className="btn-secondary" onClick={onClose}>Cancel</button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default AddResourceModal;