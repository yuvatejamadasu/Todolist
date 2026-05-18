import React from 'react';

/**
 * TaskItem Component
 * Renders a single task with toggle and delete functionality.
 */
const TaskItem = ({ task, onToggle, onDelete }) => {
  return (
    <li className="flex items-center justify-between p-4 bg-white border border-gray-100 rounded-xl shadow-sm hover:shadow-md transition-shadow duration-200 group">
      <div className="flex items-center gap-3">
        {/* Checkbox for marking task as completed */}
        <input
          type="checkbox"
          checked={task.completed}
          onChange={() => onToggle(task)}
          className="w-5 h-5 cursor-pointer accent-blue-600 rounded"
        />
        {/* Task Title with conditional styling */}
        <span 
          className={`text-lg transition-all duration-200 ${
            task.completed 
              ? 'line-through text-gray-400' 
              : 'text-gray-800'
          }`}
        >
          {task.title}
        </span>
      </div>

      {/* Delete Button */}
      <button
        onClick={() => onDelete(task.id)}
        className="opacity-0 group-hover:opacity-100 p-2 text-red-500 hover:bg-red-50 rounded-lg transition-all duration-200"
        title="Delete Task"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
        </svg>
      </button>
    </li>
  );
};

export default TaskItem;
