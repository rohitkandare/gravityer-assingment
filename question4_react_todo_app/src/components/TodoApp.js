import React, { useEffect, useState } from 'react';
import AddTodo from './AddTodo';
import Filter from './Filter';
import './TodoApp.css';
import TodoList from './TodoList';

const TodoApp = () => {
  const [todos, setTodos] = useState([]);
  const [filter, setFilter] = useState('all');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const savedTodos = localStorage.getItem('todos');
    if (savedTodos) {
      try {
        setTodos(JSON.parse(savedTodos));
      } catch (error) {
        console.error('Error loading todos from localStorage:', error);
        setTodos([]);
      }
    } else {
      fetchInitialTodos();
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos));
  }, [todos]);

  const fetchInitialTodos = async () => {
    try {
      const response = await fetch('https://dummyjson.com/todos?limit=10');
      const data = await response.json();
      const initialTodos = data.todos.map(todo => ({
        id: todo.id,
        text: todo.todo,
        completed: todo.completed,
        userId: todo.userId
      }));
      setTodos(initialTodos);
    } catch (error) {
      console.error('Error fetching initial todos:', error);
      setTodos([]);
    }
  };

  const addTodo = (text) => {
    if (text.trim()) {
      const newTodo = {
        id: Date.now(),
        text: text.trim(),
        completed: false,
        userId: 1
      };
      setTodos(prevTodos => [newTodo, ...prevTodos]);
    }
  };

  const toggleTodo = (id) => {
    setTodos(prevTodos =>
      prevTodos.map(todo =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  const deleteTodo = (id) => {
    setTodos(prevTodos => prevTodos.filter(todo => todo.id !== id));
  };

  const getFilteredTodos = () => {
    switch (filter) {
      case 'completed':
        return todos.filter(todo => todo.completed);
      case 'pending':
        return todos.filter(todo => !todo.completed);
      default:
        return todos;
    }
  };

  const getStats = () => {
    const total = todos.length;
    const completed = todos.filter(todo => todo.completed).length;
    const pending = total - completed;
    return { total, completed, pending };
  };

  if (loading) {
    return (
      <div className="todo-app loading">
        <div className="loading-spinner">
          <div className="spinner"></div>
          <p>Loading your todos...</p>
        </div>
      </div>
    );
  }

  const stats = getStats();
  const filteredTodos = getFilteredTodos();

  return (
    <div className="todo-app">
      <div className="todo-container">
        <header className="todo-header">
          <h1>Todo App</h1>
          <p>Organize your life, one task at a time</p>
        </header>

        <div className="stats-bar">
          <div className="stat">
            <span className="stat-number">{stats.total}</span>
            <span className="stat-label">Total</span>
          </div>
          <div className="stat">
            <span className="stat-number completed">{stats.completed}</span>
            <span className="stat-label">Completed</span>
          </div>
          <div className="stat">
            <span className="stat-number pending">{stats.pending}</span>
            <span className="stat-label">Pending</span>
          </div>
        </div>

        <AddTodo onAdd={addTodo} />

        <Filter 
          currentFilter={filter} 
          onFilterChange={setFilter}
          stats={stats}
        />

        <TodoList 
          todos={filteredTodos}
          onToggle={toggleTodo}
          onDelete={deleteTodo}
        />

        {filteredTodos.length === 0 && (
          <div className="empty-state">
            <div className="empty-icon">📝</div>
            <h3>No todos found</h3>
            <p>
              {filter === 'all' 
                ? "Start by adding a new todo above!" 
                : `No ${filter} todos found. Try changing the filter.`
              }
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default TodoApp; 