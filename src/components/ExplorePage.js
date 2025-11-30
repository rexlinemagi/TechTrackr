import React, { useState, useEffect } from 'react';
import axios from 'axios';
import ResourceCard from './ResourceCard';
import AddResourceModal from './AddResourceModal';

function ExplorePage() {
  const [resources, setResources] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('');
  
  // NEW: State for dynamic categories
  const [availableCategories, setAvailableCategories] = useState([]);

  // Fetch both Resources and Categories on load
  useEffect(() => {
    fetchResources();
    fetchCategories();
  }, []);

  const fetchResources = () => {
    axios.get('http://localhost:3001/api/resources')
      .then(response => {
        setResources(response.data);
      })
      .catch(error => console.error("Error fetching resources:", error));
  };

  // NEW: Fetch categories from backend
  const fetchCategories = () => {
    axios.get('http://localhost:3001/api/resources/categories')
      .then(response => {
        setAvailableCategories(response.data);
      })
      .catch(error => console.error("Error fetching categories:", error));
  };

  const handleAddResource = (newResource) => {
    axios.post('http://localhost:3001/api/resources', newResource)
      .then(response => {
        fetchResources();
        fetchCategories(); // Refresh categories in case a new one was added!
      })
      .catch(error => console.error("Error adding resource:", error));
  };

  const handleToggleSave = (id, newSavedStatus) => {
    axios.put(`http://localhost:3001/api/resources/${id}`, { saved: newSavedStatus })
      .then(response => {
        fetchResources();
      })
      .catch(error => console.error("Error updating resource:", error));
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this resource?')) {
      axios.delete(`http://localhost:3001/api/resources/${id}`)
        .then(response => {
          fetchResources();
          // We might want to refresh categories if the last item of a category was deleted, 
          // but usually keeping it cached is fine.
          fetchCategories(); 
        })
        .catch(error => console.error("Error deleting resource:", error));
    }
  };

  const filteredResources = selectedCategory
    ? resources.filter(resource => resource.category === selectedCategory)
    : resources;

  return (
    <div>
      <div className="page-header">
         <div>
          <h1 className="welcome-header">Resource Vault</h1>
          <p className="welcome-text">Discover and save learning resources</p>
        </div>
        <div className="page-controls">
          
          {/* DYNAMIC CATEGORY DROPDOWN */}
          <select 
            className="form-input"
            value={selectedCategory}
            onChange={e => setSelectedCategory(e.target.value)}
          >
            <option value="">All Categories</option>
            
            {/* Map over availableCategories */}
            {availableCategories.map((category, index) => (
              <option key={index} value={category}>
                {/* Capitalize first letter: "video" -> "Video" */}
                {category.charAt(0).toUpperCase() + category.slice(1)}
              </option>
            ))}
            
          </select>

          <button className="btn-primary" onClick={() => setIsModalOpen(true)}>
            <i className="fas fa-plus"></i> Add Resource
          </button>
        </div>
      </div>

      <div className="entries-grid">
        {filteredResources.length > 0 ? (
          filteredResources.map(resource => (
            <ResourceCard 
              key={resource.id} 
              resource={resource}
              onToggleSave={handleToggleSave} 
              onDelete={handleDelete}         
            />
          ))
        ) : (
          <div className="no-entries">
            <p>No resources found in this category.</p>
          </div>
        )}
      </div>

      <AddResourceModal 
        show={isModalOpen} 
        onClose={() => setIsModalOpen(false)}
        onAddResource={handleAddResource}
      />
    </div>
  );
}

export default ExplorePage;