import React, { useState, useRef, useEffect } from 'react';
import useTodoStore from './useTodoStore.js';

function TodoForm() {
  const [newTodoText, setNewTodoText] = useState('');
  const addTodo = useTodoStore((state) => state.addTodo);
  const inputRef = useRef(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (newTodoText.trim()) {
      addTodo(newTodoText.trim());
      setNewTodoText('');
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Escape') {
      setNewTodoText('');
      inputRef.current.blur();
    }
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      if (inputRef.current) {
        inputRef.current.focus();
      }
    }, 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <form className="todo-form" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="What needs to be done? Press Enter to add, Esc to clear."
        value={newTodoText}
        onChange={(e) => setNewTodoText(e.target.value)}
        onKeyDown={handleKeyDown}
        ref={inputRef}
        aria-label="New todo item"
      />
      <button type="submit" aria-label="Add todo">
        Add Task
      </button>
    </form>
  );
}

export default TodoForm;
