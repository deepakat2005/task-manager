import React, { useState } from 'react';
import { ThemeProvider } from './context/ThemeContext';
import { TaskProvider } from './context/TaskContext';
import Header from './components/Header';
import TaskForm from './components/TaskForm';
import FilterBar from './components/FilterBar';
import TaskList from './components/TaskList';
import './index.css';

function App() {
  const [filter, setFilter] = useState('all');

  return (
    <ThemeProvider>
      <TaskProvider>
        <div style={{ maxWidth: '600px', margin: '0 auto', padding: '2rem 1rem' }}>
          <Header />
          <main>
            {/* Task Form Section */}
            <TaskForm />

            {/* Tasks List Section */}
            <div style={{ marginTop: '2rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                <h2 style={{ fontSize: '1.2rem', fontWeight: 600 }}>Your Tasks</h2>
              </div>

              <FilterBar currentFilter={filter} setFilter={setFilter} />
              <TaskList filter={filter} />
            </div>
          </main>
        </div>
      </TaskProvider>
    </ThemeProvider>
  );
}

export default App;
