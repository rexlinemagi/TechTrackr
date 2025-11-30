-- 1. Create and Use Database
CREATE DATABASE IF NOT EXISTS techtrackr_db;
USE techtrackr_db;

-- 2. Users Table
CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) NOT NULL,
    email VARCHAR(100) NOT NULL,
    password VARCHAR(255) NOT NULL,
    theme VARCHAR(50) DEFAULT 'light-academia',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 3. Journal Entries Table
-- Matches your entries.js logic
CREATE TABLE IF NOT EXISTS entries (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    entry_date DATE NOT NULL,
    tags TEXT, -- Storing "react, css" as string
    mood VARCHAR(50),
    techStack VARCHAR(50),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 4. Resources Table
-- Matches your resources.js logic
CREATE TABLE IF NOT EXISTS resources (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    url TEXT NOT NULL,
    category VARCHAR(100),
    tags TEXT,
    saved TINYINT(1) DEFAULT 0, -- 0 for false, 1 for true
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- =========================================================
-- DUMMY DATA SEEDING (Run this to populate the app!)
-- =========================================================

-- Dummy Users
INSERT INTO users (username, email, password, theme) VALUES 
('RexDemo', 'rex@demo.com', 'password123', 'light-academia');

-- Dummy Journal Entries
INSERT INTO entries (title, description, entry_date, tags, mood, techStack) VALUES 
('Learning React Hooks', 'Explored useState and useEffect hooks. Built a simple counter app and learned about component lifecycle.', '2024-01-15', 'react, javascript, hooks', 'happy', 'react'),
('CSS Grid Mastery', 'Deep dive into CSS Grid layout. Created responsive layouts and learned about grid areas.', '2024-01-14', 'css, frontend, layout', 'confused', 'css'),
('Node.js API Development', 'Built my first REST API with Express.js. Learned about middleware and routing.', '2024-01-13', 'nodejs, backend, api', 'excited', 'nodejs'),
('TypeScript Basics', 'Started learning TypeScript. Understanding types, interfaces, and how it improves JavaScript development.', '2024-01-12', 'typescript, javascript', 'neutral', 'typescript'),
('Vue.js Components', 'Learned about Vue.js component structure and props. Built a todo list application.', '2024-01-11', 'vue, javascript, components', 'happy', 'vue'),
('Python Data Structures', 'Reviewed Python lists, dictionaries, and sets. Practiced with coding challenges.', '2024-01-10', 'python, data-structures', 'frustrated', 'python');

-- Dummy Resources
INSERT INTO resources (title, url, category, tags, saved) VALUES 
('React Official Documentation', 'https://react.dev', 'documentation', 'react, official', 1),
('JavaScript.info - Modern JavaScript Tutorial', 'https://javascript.info', 'tutorial', 'javascript, tutorial', 0),
('CSS-Tricks Complete Guide to Grid', 'https://css-tricks.com/snippets/css/complete-guide-grid/', 'article', 'css, grid, layout', 1),
('Node.js Crash Course', 'https://youtube.com/watch?v=fBNz5xF-Kx4', 'video', 'nodejs, backend, tutorial', 0),
('TypeScript Handbook', 'https://www.typescriptlang.org/docs/', 'documentation', 'typescript, official', 1),
('Vue.js Guide', 'https://vuejs.org/guide/', 'documentation', 'vue, official', 0);