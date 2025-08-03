import React, { useState } from 'react';
import './TodoItem.css';

const TodoItem = ({ todo, onToggle, onDelete, index }) => {
  const [isDeleting, setIsDeleting] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  const handleToggle = () => {
    if (!isDeleting) {
      onToggle(todo.id);
    }
  };

  const handleDelete = () => {
    if (showDeleteConfirm) {
      setIsDeleting(true);
      setTimeout(() => {
        onDelete(todo.id);
      }, 300);
    } else {
      setShowDeleteConfirm(true);
      setTimeout(() => {
        setShowDeleteConfirm(false);
      }, 3000);
    }
  };

  const handleCancelDelete = () => {
    setShowDeleteConfirm(false);
  };

  return (
    <div 
      className={`todo-item ${todo.completed ? 'completed' : ''} ${isDeleting ? 'deleting' : ''}`}
      style={{ animationDelay: `${index * 0.05}s` }}
    >
      <div className="todo-content">
        <button
          className={`checkbox ${todo.completed ? 'checked' : ''}`}
          onClick={handleToggle}
          disabled={isDeleting}
          aria-label={todo.completed ? 'Mark as incomplete' : 'Mark as complete'}
        >
          {todo.completed && (
            <svg className="check-icon" viewBox="0 0 24 24" fill="none">
              <path
                d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41L9 16.17z"
                fill="currentColor"
              />
            </svg>
          )}
        </button>
        
        <span className={`todo-text ${todo.completed ? 'completed' : ''}`}>
          {todo.text}
        </span>
      </div>

      <div className="todo-actions">
        {showDeleteConfirm ? (
          <div className="delete-confirm">
            <span className="confirm-text">Delete?</span>
            <button
              className="confirm-button confirm-yes"
              onClick={handleDelete}
              aria-label="Confirm delete"
            >
              Yes
            </button>
            <button
              className="confirm-button confirm-no"
              onClick={handleCancelDelete}
              aria-label="Cancel delete"
            >
              No
            </button>
          </div>
        ) : (
          <button
            className="delete-button"
            onClick={handleDelete}
            disabled={isDeleting}
            aria-label="Delete todo"
          >
            <svg className="delete-icon" viewBox="0 0 24 24" fill="none">
              <path
                d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z"
                fill="currentColor"
              />
            </svg>
          </button>
        )}
      </div>
    </div>
  );
};

export default TodoItem; 