// path: frontend/task-manager-ui/src/components/TaskList.jsx
import React, { useState, useContext } from 'react';
import { TaskContext } from '../context/TaskContext';

function TaskList() {
  const { tasks, deleteTask, updateTask } = useContext(TaskContext);
  const [filter, setFilter] = useState('all');

  const [editingId, setEditingId] = useState(null);
  const [editTitle, setEditTitle] = useState('');
  const [editDescription, setEditDescription] = useState('');

  const startEditing = (task) => {
    setEditingId(task.id);
    setEditTitle(task.title);
    setEditDescription(task.description);
  };

  const handleSave = async (task) => {
    await updateTask(task.id, { ...task, title: editTitle, description: editDescription });
    setEditingId(null); 
  };

  const handleToggleComplete = async (task) => {
    await updateTask(task.id, { ...task, isComplete: !task.isComplete });
  };

  const safeTasks = Array.isArray(tasks) ? tasks : [];
  const filteredTasks = safeTasks.filter(task => {
    if (filter === 'active') return !task.isComplete;
    if (filter === 'completed') return task.isComplete;
    return true;
  });

  // Reusable style objects
  const baseButtonStyle = {
    padding: '8px 16px',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    fontWeight: '600',
    fontSize: '0.9rem',
    marginRight: '8px',
    transition: 'background-color 0.2s, opacity 0.2s'
  };

  const getTabStyle = (tabName) => ({
    ...baseButtonStyle,
    backgroundColor: filter === tabName ? '#007bff' : '#f0f0f0',
    color: filter === tabName ? '#fff' : '#333',
    border: '1px solid #ccc'
  });

  return (
    <div className="task-list-container">
      {/* Navigation filter */}
      <div style={{ marginBottom: '20px', display: 'flex', gap: '4px' }}>
        <button onClick={() => setFilter('all')} style={getTabStyle('all')}>All ({safeTasks.length})</button>
        <button onClick={() => setFilter('active')} style={getTabStyle('active')}>Active ({safeTasks.filter(t => !t.isComplete).length})</button>
        <button onClick={() => setFilter('completed')} style={getTabStyle('completed')}>Completed ({safeTasks.filter(t => t.isComplete).length})</button>
      </div>

      <div className="task-list">
        {filteredTasks.length === 0 ? (
          <p style={{ textAlign: 'center', color: '#666', margin: '20px 0' }}>No {filter !== 'all' ? filter : ''} tasks found.</p>
        ) : (
          filteredTasks.map(task => (
            <div 
              key={task.id} 
              style={{ 
                border: '1px solid #eaeaea', 
                margin: '12px 0', 
                padding: '20px', 
                borderRadius: '6px',
                backgroundColor: task.isComplete ? '#fcfcfc' : '#fff',
                opacity: task.isComplete ? 0.8 : 1,
                boxShadow: '0 1px 3px rgba(0,0,0,0.02)'
              }}
            >
              {editingId === task.id ? (
                /* Inline edit management layout mode */
                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  <input 
                    type="text" 
                    value={editTitle} 
                    onChange={(e) => setEditTitle(e.target.value)} 
                    style={{ padding: '8px', fontSize: '1rem', borderRadius: '4px', border: '1px solid #ccc' }}
                  />
                  <textarea 
                    value={editDescription} 
                    onChange={(e) => setEditDescription(e.target.value)} 
                    style={{ padding: '8px', minHeight: '60px', borderRadius: '4px', border: '1px solid #ccc' }}
                  />
                  <div>
                    <button 
                      onClick={() => handleSave(task)} 
                      style={{ ...baseButtonStyle, backgroundColor: '#007bff', color: 'white' }}
                      onMouseOver={(e) => e.target.style.backgroundColor = '#0056b3'}
                      onMouseOut={(e) => e.target.style.backgroundColor = '#007bff'}
                    >
                      Save
                    </button>
                    <button 
                      onClick={() => setEditingId(null)} 
                      style={{ ...baseButtonStyle, backgroundColor: '#6c757d', color: 'white' }}
                      onMouseOver={(e) => e.target.style.backgroundColor = '#5a6268'}
                      onMouseOut={(e) => e.target.style.backgroundColor = '#6c757d'}
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              ) : (
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '15px' }}>
                  <input 
                    type="checkbox" 
                    checked={task.isComplete || false} 
                    onChange={() => handleToggleComplete(task)}
                    style={{ marginTop: '5px', transform: 'scale(1.2)', cursor: 'pointer' }}
                  />
                  <div style={{ flexGrow: 1 }}>
                    <h3 style={{ margin: '0 0 6px 0', textDecoration: task.isComplete ? 'line-through' : 'none', color: task.isComplete ? '#888' : '#1a1a1a' }}>
                      {task.title}
                    </h3>
                    <p style={{ margin: '0 0 15px 0', color: task.isComplete ? '#aaa' : '#4a4a4a', lineHeight: '1.4' }}>{task.description}</p>
                    
                    <div style={{ display: 'flex' }}>
                      <button 
                        onClick={() => startEditing(task)} 
                        disabled={task.isComplete}
                        style={{ 
                          ...baseButtonStyle, 
                          backgroundColor: '#6c757d', 
                          color: 'white',
                          opacity: task.isComplete ? 0.5 : 1,
                          cursor: task.isComplete ? 'not-allowed' : 'pointer'
                        }}
                        onMouseOver={(e) => !task.isComplete && (e.target.style.backgroundColor = '#5a6268')}
                        onMouseOut={(e) => !task.isComplete && (e.target.style.backgroundColor = '#6c757d')}
                      >
                        Edit
                      </button>
                      
                      <button 
                        onClick={() => deleteTask(task.id)} 
                        style={{ ...baseButtonStyle, backgroundColor: '#dc3545', color: 'white' }}
                        onMouseOver={(e) => e.target.style.backgroundColor = '#bd2130'}
                        onMouseOut={(e) => e.target.style.backgroundColor = '#dc3545'}
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default TaskList;