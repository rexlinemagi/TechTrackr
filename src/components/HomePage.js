import React, { useState, useEffect } from 'react';
import axios from 'axios';

function HomePage({ username }) {
  const [totalEntries, setTotalEntries] = useState(0);
  const [recentEntries, setRecentEntries] = useState([]);
  const [favoriteTech, setFavoriteTech] = useState('N/A');
  const [currentStreak, setCurrentStreak] = useState(0);
  const [topTags, setTopTags] = useState([]);
  const [maxTagCount, setMaxTagCount] = useState(1);

  useEffect(() => {
    axios.get('http://localhost:3001/api/entries/home-summary')
      .then(response => {
        setTotalEntries(response.data.totalEntries);
        setRecentEntries(response.data.recentEntries.map(entry => ({
          ...entry,
          tags: typeof entry.tags === 'string' ? entry.tags.split(',') : []
        })));
        setFavoriteTech(response.data.favoriteTech || 'N/A');
        setCurrentStreak(response.data.currentStreak || 0);
        setTopTags(response.data.topTags || []);
        setMaxTagCount(response.data.maxTagCount || 1);
      })
      .catch(error => console.error("Error fetching home summary:", error));
  }, []);
  
  const getMoodEmoji = (mood) => {
    const moodMap = {
      'frustrated': '😤',
      'confused': '🤔',
      'neutral': '😐',
      'happy': '😊',
      'excited': '😎'
    };
    return moodMap[mood] || '😐';
  };

  const formatDate = (dateString) => {
    try {
      if (!dateString || isNaN(new Date(dateString))) {
        return 'Invalid Date';
      }
      return new Date(dateString).toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric'
      });
    } catch (e) {
      console.error("Error formatting date:", dateString, e);
      return 'Invalid Date';
    }
  };

  return (
    <div>
      <div className="welcome-container fade-in">
         <h1 className="welcome-header">Hey {username || 'Developer'} 👋</h1>
         <p className="welcome-text">Ready to track your learning progress today?</p>
      </div>

      <div className="stats-grid">
        <div className="stats-card">
          <div className="stats-card-content">
            <div>
              <p className="stats-card-title">Current Streak</p>
              <p className="stats-card-value">{currentStreak} days</p>
            </div>
            <i className="fas fa-fire stats-card-icon"></i>
          </div>
        </div>

        <div className="stats-card" style={{ animationDelay: '0.1s' }}>
          <div className="stats-card-content">
            <div>
              <p className="stats-card-title">Total Entries</p>
              <p className="stats-card-value">{totalEntries}</p>
            </div>
            <i className="fas fa-book stats-card-icon"></i>
          </div>
        </div>

        <div className="stats-card" style={{ animationDelay: '0.2s' }}>
          <div className="stats-card-content">
            <div>
              <p className="stats-card-title">Favorite Tech</p>
              <p className="stats-card-value">{favoriteTech}</p>
            </div>
            <i className="fab fa-react stats-card-icon"></i>
          </div>
        </div>
      </div>

      <div className="home-content-grid">
        <div className="card" style={{ animationDelay: '0.3s' }}>
          <h3 className="card-header">Recent Entries</h3>
          <div>
            {recentEntries.map(entry => (
              <div key={entry.id} className="recent-entry-item">
                <div>
                  <p>{entry.title}</p>
                  <p className="welcome-text">
                     {formatDate(entry.entry_date)} • {entry.tags.join(', ')}
                  </p>
                </div>
                <span>{getMoodEmoji(entry.mood)}</span>
              </div>
            ))}
            {recentEntries.length === 0 && <p className="welcome-text">No recent entries yet!</p>}
          </div>
        </div>

        <div className="card" style={{ animationDelay: '0.4s' }}>
          <h3 className="card-header">Technology Focus</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {topTags.length > 0 ? (
              topTags.map((item) => (
                <div key={item.tag} className="progress-goal-item">
                  <div className="progress-labels">
                    <span>{item.tag}</span>
                    <span>{item.count} {item.count > 1 ? 'Entries' : 'Entry'}</span>
                  </div>
                  <div className="progress-bar-container">
                    <div style={{ 
                      width: `${(item.count / maxTagCount) * 100}%`, 
                      backgroundColor: 'var(--primary)', 
                      height: '100%', 
                      borderRadius: '9999px' 
                    }}>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <p className="welcome-text">Start logging entries to see your top tech!</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default HomePage;