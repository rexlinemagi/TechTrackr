import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import HomePage from './components/HomePage';
import EntriesPage from './components/EntriesPage';
import AddEntryPage from './components/AddEntryPage';
import SettingsPage from './components/SettingsPage';
import AnalyticsPage from './components/AnalyticsPage';
import ExplorePage from './components/ExplorePage';
import LoginPage from './components/LoginPage';
import RegisterPage from './components/RegisterPage';
import FloatingActionButton from './components/FloatingActionButton';
import './App.css';

function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [theme, setTheme] = useState('light-academia');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [authPage, setAuthPage] = useState('login');
  const [entryToEdit, setEntryToEdit] = useState(null);
  const [loggedInUsername, setLoggedInUsername] = useState('');

  useEffect(() => {
    document.body.setAttribute('data-theme', theme);
  }, [theme]);

  const handleLoginSuccess = (username) => {
    setLoggedInUsername(username);
    setIsLoggedIn(true);
    setCurrentPage('home');
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setCurrentPage('home');
    setAuthPage('login');
  };

  if (!isLoggedIn) {
    if (authPage === 'login') {
      return <LoginPage handleLoginSuccess={handleLoginSuccess} setAuthPage={setAuthPage} />;
    } else {
      return <RegisterPage setIsLoggedIn={setIsLoggedIn} setAuthPage={setAuthPage} />;
    }
  }

  return (
    <div className="app-container">
      <Sidebar 
        setCurrentPage={setCurrentPage} 
        currentPage={currentPage}
      />
      <main className="main-content">
        {currentPage === 'home' && <HomePage username={loggedInUsername} />}
        {currentPage === 'entries' && <EntriesPage setCurrentPage={setCurrentPage} setEntryToEdit={setEntryToEdit} />}
        {currentPage === 'add-entry' && <AddEntryPage setCurrentPage={setCurrentPage} entryToEdit={entryToEdit} setEntryToEdit={setEntryToEdit} />}
        {currentPage === 'settings' && (
          <SettingsPage
            theme={theme}
            setTheme={setTheme}
            handleLogout={handleLogout}
          />
        )}
        {currentPage === 'analytics' && <AnalyticsPage />}
        {currentPage === 'explore' && <ExplorePage />}
      </main>
      <FloatingActionButton setCurrentPage={setCurrentPage} />
    </div>
  );
}

export default App;