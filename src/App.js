import React, { useState } from 'react'
import TaskForm from './components/TaskForm'
import TaskList from './components/TaskList'
import './App.css'

function App() {
  const [tasks, setTasks] = useState([])

  const addTask = text => {
    const newTask = { id: Date.now(), text, completed: false }
    setTasks(prev => [newTask, ...prev])
  }

  const toggleTask = id =>
    setTasks(prev =>
      prev.map(task =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    )

  const deleteTask = id =>
    setTasks(prev => prev.filter(task => task.id !== id))

  const clearCompleted = () =>
    setTasks(prev => prev.filter(task => !task.completed))

  return (
    <div className="App">
      <h1>QuickTasks</h1>
      <TaskForm onAdd={addTask} />
      <TaskList
        tasks={tasks}
        onToggle={toggleTask}
        onDelete={deleteTask}
      />
      <button
        className="clear-completed"
        onClick={clearCompleted}
        disabled={!tasks.some(t => t.completed)}
      >
        Clear Completed
      </button>
    </div>
  )
}

export default App
