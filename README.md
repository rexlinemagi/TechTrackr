# 🚀 TechTrackr - Developer Learning Journal

**TechTrackr** is a full-stack personal productivity platform designed for developers to document their learning journey, track daily progress, and curate a vault of educational resources.

Unlike generic note-taking apps, TechTrackr is built with a developer-first mindset, featuring code-centric tagging, mood tracking for debugging sessions, and analytics to visualize learning streaks.

## ✨ Key Features

* **📖 Journaling Engine:** Create, edit, and manage daily learning logs with mood tracking.
* **🏷️ Dynamic Tagging System:** Filters automatically update based on the tech stack you log (e.g., React, Node.js).
* **📊 Analytics Dashboard:** Visual insights into your productivity streaks, mood patterns, and top technologies using Chart.js.
* **💎 Resource Vault:** A dedicated space to save and categorize tutorials, documentation, and videos.
* **🎨 Theming:** Multiple aesthetic themes including "Dark Academia," "Silicon Valley," and "Pastel Tech."

## 🛠️ Tech Stack

* **Frontend:** React.js, Chart.js, Tailwind CSS
* **Backend:** Node.js, Express.js
* **Database:** MySQL
* **Communication:** REST API (Axios)

## 💻 How to Run This Project

### Prerequisites
* Node.js installed
* MySQL Server running (e.g., via XAMPP, WAMP, or Workbench)

### 1. Setup the Database
1.  Open your MySQL tool (phpMyAdmin or Workbench).
2.  Create a new database named `techtrackr_db`.
3.  **Import the Schema:** Locate the `db_schema.sql` file in the `server` folder of this project and import it.
    * *This will create the `users`, `entries`, and `resources` tables and populate them with demo data.*
4. Replace **YOUR_DB_PASSWORD_HERE** with the password to your database in `db.js` file in the `server` folder of this project.

### 2. Setup the Backend
Open a terminal in the project root:
```bash
cd server
npm install
# Note: Ensure your db.js file matches your local MySQL password!
npm start
````

*The server will run on `http://localhost:3001`*

### 3\. Setup the Frontend

Open a **new** terminal window:

```bash
# Depending on your folder structure, go to the client folder
cd client 
npm install
npm start
```

*The app will launch on `http://localhost:3000`*

## 📂 Project Structure

```text
techtrackr/
├── client/                 # React Frontend
│   ├── src/
│   │   ├── components/     # UI Components (Entries, Vault, etc.)
│   │   └── App.js          # Main Routing Logic
├── server/                 # Node.js Backend
│   ├── routes/             # API Endpoints (Auth, Entries, Resources)
│   ├── db.js               # Database Connection
│   ├── db_schema.sql       # SQL Import File
│   └── index.js            # Server Entry Point
└── README.md
```

## 🚧 Project Status

This is a **Project** developed by a final year BCA student.

  * **Note:** User authentication is currently simplified for demonstration purposes (plain text storage) to ensure seamless testing for reviewers.

-----

Made with ☕, React, and a lot of debugging by **Rexline Magi J M**.