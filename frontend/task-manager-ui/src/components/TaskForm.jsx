// path: frontend/task-manager-ui/src/components/TaskForm.jsx
import React, { useState, useContext } from 'react';
import { TaskContext } from '../context/TaskContext';

function TaskForm() {
  const { addTask } = useContext(TaskContext);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [errors, setErrors] = useState([]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrors([]);
    
    const result = await addTask({ title, description, isComplete: false });
    if (result.success) {
      setTitle('');
      setDescription('');
    } else {
      setErrors(result.errors);
    }
  };

  return (
    <div style={{ marginBottom: '30px', padding: '20px', border: '1px solid #eaeaea', borderRadius: '8px', backgroundColor: '#fafafa' }}>
      <h3 style={{ margin: '0 0 15px 0', color: '#333' }}>Create New Task</h3>
      
      {errors.length > 0 && (
        <div style={{ backgroundColor: '#ffebee', color: '#c62828', padding: '12px', borderRadius: '4px', marginBottom: '15px' }}>
          <ul style={{ margin: 0, paddingLeft: '20px' }}>
            {errors.map((err, idx) => <li key={idx}>{err}</li>)}
          </ul>
        </div>
      )}

      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        <input 
          type="text" 
          placeholder="Task Title" 
          value={title} 
          onChange={(e) => setTitle(e.target.value)}
          style={{ padding: '10px', borderRadius: '4px', border: '1px solid #ccc', fontSize: '1rem' }}
        />
        <textarea 
          placeholder="Task Description" 
          value={description} 
          onChange={(e) => setDescription(e.target.value)}
          style={{ padding: '10px', borderRadius: '4px', border: '1px solid #ccc', fontSize: '1rem', minHeight: '80px', resize: 'vertical' }}
        />
        
        <button 
          type="submit" 
          style={{ 
            padding: '10px 20px', 
            backgroundColor: '#007bff', 
            color: 'white', 
            border: 'none', 
            borderRadius: '4px', 
            cursor: 'pointer',
            fontWeight: '600',
            fontSize: '1rem',
            alignSelf: 'flex-start',
            transition: 'background-color 0.2s'
          }}
          onMouseOver={(e) => e.target.style.backgroundColor = '#0056b3'}
          onMouseOut={(e) => e.target.style.backgroundColor = '#007bff'}
        >
          Add Task
        </button>
      </form>
    </div>
  );
}

export default TaskForm;