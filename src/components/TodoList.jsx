import React, { useState } from 'react';
import useTodoStore from './useTodoStore.js';
import TodoItem from './TodoItem.jsx';

function TodoList() {
  const todos = useTodoStore((state) => state.todos);
  const reorderTodos = useTodoStore((state) => state.reorderTodos);

  const [draggedItemId, setDraggedItemId] = useState(null);

  const handleDragStart = (e, id) => {
    setDraggedItemId(id);
    e.dataTransfer.effectAllowed = 'move';
    e.dataTransfer.setData('text/plain', id);
    e.currentTarget.classList.add('dragging');
  };

  const handleDragEnter = (e, id) => {
    e.preventDefault();
    if (draggedItemId === id) return;

    document.querySelectorAll('.todo-item').forEach(item => {
      item.classList.remove('drag-over');
    });
    e.currentTarget.classList.add('drag-over');
  };

  const handleDragLeave = (e) => {
    e.currentTarget.classList.remove('drag-over');
  };

  const handleDragOver = (e) => {
    e.preventDefault();
  };

  const handleDrop = (e, targetId) => {
    e.preventDefault();
    e.currentTarget.classList.remove('drag-over');

    if (draggedItemId && draggedItemId !== targetId) {
      reorderTodos(draggedItemId, targetId);
    }
    setDraggedItemId(null);
  };

  const handleDragEnd = (e) => {
    e.currentTarget.classList.remove('dragging');
    document.querySelectorAll('.todo-item').forEach(item => {
      item.classList.remove('drag-over');
    });
    setDraggedItemId(null);
  };

  return (
    <ul className="todo-list">
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onDragStart={(e) => handleDragStart(e, todo.id)}
          onDragEnter={(e) => handleDragEnter(e, todo.id)}
          onDragLeave={handleDragLeave}
          onDragOver={handleDragOver}
          onDrop={(e) => handleDrop(e, todo.id)}
          onDragEnd={handleDragEnd}
        />
      ))}
    </ul>
  );
}

export default TodoList;
