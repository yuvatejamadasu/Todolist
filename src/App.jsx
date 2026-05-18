import React, { useState, useEffect } from 'react';
import TaskInput from './components/TaskInput';
import TaskList from './components/TaskList';

const API_URL = 'http://localhost:8080/tasks';

function App() {
  const [tasks, setTasks] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [usingFallback, setUsingFallback] = useState(false);

  // Fetch tasks on page load
  useEffect(() => {
    fetchTasks();
  }, []);

  // GET /tasks
  const fetchTasks = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await fetch(API_URL);
      if (!response.ok) throw new Error('Failed to fetch from API');
      const data = await response.json();
      setTasks(data);
      setUsingFallback(false);
    } catch (err) {
      console.warn("Backend not available, using local state fallback.");
      setUsingFallback(true);
      // Load from localStorage if available, otherwise start empty
      const savedTasks = localStorage.getItem('localTasks');
      if (savedTasks) setTasks(JSON.parse(savedTasks));
    } finally {
      setIsLoading(false);
    }
  };

  // POST /tasks
  const addTask = async (title) => {
    const newTask = { title, completed: false };
    setIsLoading(true);

    if (usingFallback) {
      // Simulate API Delay
      setTimeout(() => {
        const localTask = { ...newTask, id: Date.now() };
        const updatedTasks = [...tasks, localTask];
        setTasks(updatedTasks);
        localStorage.setItem('localTasks', JSON.stringify(updatedTasks));
        setIsLoading(false);
      }, 300);
      return;
    }

    try {
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newTask),
      });
      if (!response.ok) throw new Error('Failed to add task');
      const data = await response.json();
      setTasks([...tasks, data]);
    } catch (err) {
      setError("Error adding task. Try again.");
    } finally {
      setIsLoading(false);
    }
  };

  // PUT /tasks/{id}
  const toggleTask = async (task) => {
    const updatedTask = { ...task, completed: !task.completed };

    if (usingFallback) {
      const updatedTasks = tasks.map(t => t.id === task.id ? updatedTask : t);
      setTasks(updatedTasks);
      localStorage.setItem('localTasks', JSON.stringify(updatedTasks));
      return;
    }

    try {
      const response = await fetch(`${API_URL}/${task.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updatedTask),
      });
      if (!response.ok) throw new Error('Failed to update task');
      setTasks(tasks.map(t => t.id === task.id ? updatedTask : t));
    } catch (err) {
      setError("Error updating task.");
    }
  };

  // DELETE /tasks/{id}
  const deleteTask = async (id) => {
    if (usingFallback) {
      const updatedTasks = tasks.filter(t => t.id !== id);
      setTasks(updatedTasks);
      localStorage.setItem('localTasks', JSON.stringify(updatedTasks));
      return;
    }

    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: 'DELETE',
      });
      if (!response.ok) throw new Error('Failed to delete task');
      setTasks(tasks.filter(t => t.id !== id));
    } catch (err) {
      setError("Error deleting task.");
    }
  };

  return (
    <div className="w-full max-w-md mx-auto p-6 bg-white rounded-2xl shadow-xl border border-gray-100">
      <header className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 text-center">My Tasks</h1>
        {usingFallback && (
          <p className="text-xs text-center text-orange-500 mt-2 font-medium">
            ⚠️ Backend unavailable. Running in Offline Mode (LocalStorage).
          </p>
        )}
      </header>

      {/* Error Message */}
      {error && (
        <div className="mb-4 p-3 bg-red-100 text-red-700 text-sm rounded-lg text-center font-medium animate-pulse">
          {error}
        </div>
      )}

      {/* Input Section */}
      <TaskInput onAddTask={addTask} isLoading={isLoading} />

      {/* Task List Section */}
      {isLoading && tasks.length === 0 ? (
        <div className="text-center py-10">
          <div className="inline-block animate-spin rounded-full h-8 w-8 border-4 border-blue-500 border-t-transparent"></div>
          <p className="mt-2 text-gray-500 font-medium">Loading tasks...</p>
        </div>
      ) : (
        <TaskList tasks={tasks} onToggle={toggleTask} onDelete={deleteTask} />
      )}

      {/* Footer Info */}
      <footer className="mt-8 pt-6 border-t border-gray-100 text-center">
        <p className="text-xs text-gray-400 font-medium">
          {tasks.filter(t => !t.completed).length} items remaining
        </p>
      </footer>
    </div>
  );
}

export default App;
