// path: frontend/task-manager-ui/src/App.jsx
import React, { useContext } from 'react';
import { TaskContext } from './context/TaskContext';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';
import LoginForm from './components/LoginForm';

function AppContent() {
  const { isAuthenticated, loading, user, logout } = useContext(TaskContext);

  // session verification guardrail
  if (loading) {
    return (
      <div style={{ 
        display: 'flex', 
        justifyContent: 'center', 
        alignItems: 'center', 
        height: '100vh', 
        fontFamily: 'sans-serif',
        color: '#555'
      }}>
        <h3>Validating secure workspace session...</h3>
      </div>
    );
  }

  // security Authentication Gate
  if (!isAuthenticated) {
    return <LoginForm />;
  }

  return (
    <div style={{ 
      maxWidth: '800px', 
      margin: '40px auto', 
      padding: '20px', 
      fontFamily: 'system-ui, -apple-system, sans-serif' 
    }}>
      <header style={{ 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center', 
        borderBottom: '2px solid #eaeaea', 
        paddingBottom: '15px', 
        marginBottom: '25px' 
      }}>
        <div>
          <h1 style={{ margin: '0 0 5px 0', color: '#1a1a1a', fontSize: '1.75rem' }}>Task Management Console</h1>
          <span style={{ fontSize: '0.9rem', color: '#666' }}>
            Operator Identity: <strong style={{ color: '#007bff' }}>{user}</strong>
          </span>
        </div>
        <button 
          onClick={logout} 
          style={{ 
            padding: '8px 16px', 
            backgroundColor: '#dc3545', 
            color: 'white', 
            border: 'none', 
            borderRadius: '4px', 
            cursor: 'pointer',
            fontWeight: '600',
            transition: 'background-color 0.2s'
          }}
          onMouseOver={(e) => e.target.style.backgroundColor = '#bd2130'}
          onMouseOut={(e) => e.target.style.backgroundColor = '#dc3545'}
        >
          Logout
        </button>
      </header>

      <main>
        <TaskForm />
        <TaskList />
      </main>
    </div>
  );
}

function App() {
  return (
    <AppContent />
  );
}

export default App;