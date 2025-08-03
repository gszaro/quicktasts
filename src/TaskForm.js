import React, { useState } from 'react';

function TaskForm({ addTask }) {
  const [input, setInput] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    addTask(input);
    setInput('');
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: '20px' }}>
      <input
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Add a task..."
        style={{ padding: '10px', width: '70%' }}
      />
      <button type="submit" style={{ padding: '10px 15px', marginLeft: '10px' }}>
        Add
      </button>
    </form>
  );
}

export default TaskForm;
