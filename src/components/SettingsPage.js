import React, { useState } from 'react';

function SettingsPage({ theme, setTheme, handleLogout }) {
  const [fontSize, setFontSize] = useState(16);

  return (
    <div style={{ fontSize: `${fontSize}px` }}>
      <div className="page-header">
        <div>
          <h1 className="welcome-header">Settings</h1>
          <p className="welcome-text">Customize your TechTrackr experience</p>
        </div>
      </div>
      
      <div className="settings-container">
        <div className="card">
          <h3 className="card-header">Theme Selection</h3>
          <p className="welcome-text">Choose your preferred visual theme</p>
          <div className="theme-selector">
            <div className={theme === 'dark-academia' ? 'theme-option active' : 'theme-option'} onClick={() => setTheme('dark-academia')}>
              <span>🕯️📖</span><div>Dark Academia</div>
            </div>
            <div className={theme === 'light-academia' ? 'theme-option active' : 'theme-option'} onClick={() => setTheme('light-academia')}>
              <span>☀️📚</span><div>Light Academia</div>
            </div>
            <div className={theme === 'pastel-tech' ? 'theme-option active' : 'theme-option'} onClick={() => setTheme('pastel-tech')}>
              <span>💾🎀</span><div>Pastel Tech Girl</div>
            </div>
            <div className={theme === 'solarized' ? 'theme-option active' : 'theme-option'} onClick={() => setTheme('solarized')}>
              <span>☀️🌊</span><div>Solarized Serenity</div>
            </div>
            <div className={theme === 'silicon-valley' ? 'theme-option active' : 'theme-option'} onClick={() => setTheme('silicon-valley')}>
              <span>🌁💻</span><div>Silicon Valley</div>
            </div>
            <div className={theme === 'dev-doodles' ? 'theme-option active' : 'theme-option'} onClick={() => setTheme('dev-doodles')}>
              <span>💡🖍️</span><div>Dev Doodles</div>
            </div>
          </div>
        </div>

        <div className="card">
          <h3 className="card-header">Font Size</h3>
          <div className="font-slider-container">
            <label>Small</label>
            <input 
              type="range" 
              min="12" 
              max="30" 
              value={fontSize}
              onChange={(e) => setFontSize(e.target.value)}
            />
            <label>Large</label>
          </div>
          <p className="welcome-text" style={{textAlign: 'center', marginTop: '0.5rem'}}>
            Current size: <span>{fontSize}px</span>
          </p>
        </div>

        <div className="card">
          <h3 className="card-header">Account Actions</h3>
          <button className="btn-secondary" onClick={handleLogout}>
             <i className="fas fa-sign-out-alt"></i> Log Out
          </button>
        </div>
      </div>
    </div>
  );
}

export default SettingsPage;