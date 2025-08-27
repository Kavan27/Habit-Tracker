import React from 'react';
import './App.css';

const sidebarItems = [
  { label: 'Profile', icon: '👤' },
  { label: 'Calendar', icon: '📅' },
  { label: 'Tasks', icon: '📝' },
  { label: 'Statistics', icon: '📊' },
  { label: 'Badges', icon: '🏅' },
  { label: 'Add Task', icon: '➕' },
  { label: 'Settings', icon: '⚙️' },
];

// Sample habits for the UI
// TODO: replace with data from backend
const sampleHabits = [
  { id: 1, text: '10 Min Meditate Everyday' },
  { id: 2, text: 'Go To Gym' },
  { id: 3, text: 'Read 30 Min A Day' },
];

function App() {
  const today = new Date();
  const day = today.getDate();
  const dayName = today.toLocaleDateString('en-US', { weekday: 'short' });
  const weekDays = [day - 2, day - 1, day, day + 1, day + 2];

  return (
    <div className="app-container">
      <aside className="sidebar">
        {sidebarItems.map((item) => (
          <div key={item.label} className="sidebar-item">
            <span className="sidebar-icon" role="img" aria-label={item.label}>{item.icon}</span>
            <span className="sidebar-label">{item.label}</span>
          </div>
        ))}
      </aside>

      <main className="main-content">
        <div className="top-bar">
          <button className="auth-button">Login</button>
          <button className="auth-button">Sign Up</button>
        </div>

        <div className="date-header">
          {weekDays.map((num) => (
            <span key={num} className={`date-number ${num === day ? 'active' : ''}`}>{num}</span>
          ))}
        </div>
        <div className="day-name">{dayName}</div>

        <div className="habit-list">
          {sampleHabits.map((habit) => (
            <div key={habit.id} className="habit-item">
              <span className="habit-icon" role="img" aria-label="habit">🏁</span>
              <span className="habit-text">{habit.text}</span>
              <div className="habit-actions">
                <button className="action-btn" onClick={() => {/* TODO: send incomplete status to backend */}}>❌</button>
                <button className="action-btn" onClick={() => {/* TODO: send complete status to backend */}}>✔️</button>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}

export default App;
