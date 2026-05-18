import React, { useState } from 'react';

/**
 * TaskInput Component
 * Handles adding new tasks with a clean UI.
 */
const TaskInput = ({ onAddTask, isLoading }) => {
  const [taskTitle, setTaskTitle] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (taskTitle.trim()) {
      onAddTask(taskTitle);
      setTaskTitle(''); // Clear input after adding
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-2 mb-6">
      <input
        type="text"
        value={taskTitle}
        onChange={(e) => setTaskTitle(e.target.value)}
        placeholder="Add a new task..."
        className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all duration-200"
        disabled={isLoading}
      />
      <button
        type="submit"
        disabled={!taskTitle.trim() || isLoading}
        className={`px-6 py-2 rounded-lg font-semibold text-white transition-all duration-200 
          ${!taskTitle.trim() || isLoading 
            ? 'bg-blue-300 cursor-not-allowed' 
            : 'bg-blue-600 hover:bg-blue-700 active:scale-95'}`}
      >
        {isLoading ? 'Adding...' : 'Add'}
      </button>
    </form>
  );
};

export default TaskInput;
