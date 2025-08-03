import React, { useState } from 'react';
import './AddTodo.css';

const AddTodo = ({ onAdd }) => {
  const [text, setText] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!text.trim()) {
      return;
    }

    setIsSubmitting(true);
    
    try {
      await new Promise(resolve => setTimeout(resolve, 300));
      onAdd(text);
      setText('');
    } catch (error) {
      console.error('Error adding todo:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  return (
    <div className="add-todo">
      <form onSubmit={handleSubmit} className="add-todo-form">
        <div className="input-group">
          <input
            type="text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="What needs to be done?"
            className="todo-input"
            disabled={isSubmitting}
            maxLength={200}
          />
          <button
            type="submit"
            className={`add-button ${isSubmitting ? 'submitting' : ''}`}
            disabled={!text.trim() || isSubmitting}
          >
            {isSubmitting ? (
              <span className="loading-dots">
                <span></span>
                <span></span>
                <span></span>
              </span>
            ) : (
              <>
                <span className="add-icon">+</span>
                <span className="add-text">Add</span>
              </>
            )}
          </button>
        </div>
        {text.length > 0 && (
          <div className="character-count">
            {text.length}/200 characters
          </div>
        )}
      </form>
    </div>
  );
};

export default AddTodo; 