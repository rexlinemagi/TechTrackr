function Sidebar({ setCurrentPage, currentPage }) {
  const isActive = (pageName) => {
    return currentPage === pageName ? 'active' : '';
  };

  return (
    <div className="sidebar">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray flex items-center">
          <i className="fas fa-code mr-2"></i>
          TechTrackr
        </h1>
        <p className="text-sm opacity-75 text-gray">Developer Learning Journal</p>
      </div>

      <nav className="sidebar-nav">
        <button className={`nav-item flex items-center text-gray ${isActive('home')}`} onClick={() => setCurrentPage('home')}>
          <i className="fas fa-home mr-3"></i> Home
        </button>
        <button className={`nav-item flex items-center text-gray ${isActive('entries')}`} onClick={() => setCurrentPage('entries')}>
          <i className="fas fa-book mr-3"></i> Journal Entries
        </button>
        <button className={`nav-item flex items-center text-gray ${isActive('add-entry')}`} onClick={() => setCurrentPage('add-entry')}>
          <i className="fas fa-plus mr-3"></i> Add Entry
        </button>
        <button className={`nav-item flex items-center text-gray ${isActive('analytics')}`} onClick={() => setCurrentPage('analytics')}>
          <i className="fas fa-chart-bar mr-3"></i> Analytics
        </button>
        <button className={`nav-item flex items-center text-gray ${isActive('explore')}`} onClick={() => setCurrentPage('explore')}>
          <i className="fas fa-compass mr-3"></i> Explore
        </button>
        <button className={`nav-item flex items-center text-gray ${isActive('settings')}`} onClick={() => setCurrentPage('settings')}>
          <i className="fas fa-cog mr-3"></i> Settings
        </button>
      </nav>
    </div>
  );
}

export default Sidebar;