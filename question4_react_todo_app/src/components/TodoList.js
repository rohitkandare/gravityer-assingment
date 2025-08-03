import React from 'react';
import TodoItem from './TodoItem';
import './TodoList.css';

const TodoList = ({ todos, onToggle, onDelete }) => {
  if (todos.length === 0) {
    return null;
  }

  return (
    <div className="todo-list">
      <div className="todo-list-container">
        {todos.map((todo, index) => (
          <TodoItem
            key={todo.id}
            todo={todo}
            onToggle={onToggle}
            onDelete={onDelete}
            index={index}
          />
        ))}
      </div>
    </div>
  );
};

export default TodoList; 