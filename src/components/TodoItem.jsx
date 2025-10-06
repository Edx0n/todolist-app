import React, { useState, useRef, useEffect } from 'react';
import useTodoStore from './useTodoStore.js';

function TodoItem({
  todo,
  onDragStart,
  onDragEnter,
  onDragLeave,
  onDragOver,
  onDrop,
  onDragEnd
}) {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(todo.text);
  const inputRef = useRef(null);

  const toggleTodo = useTodoStore((state) => state.toggleTodo);
  const deleteTodo = useTodoStore((state) => state.deleteTodo);
  const editTodo = useTodoStore((state) => state.editTodo);

  useEffect(() => {
    if (isEditing && inputRef.current) {
      inputRef.current.focus();
      inputRef.current.setSelectionRange(inputRef.current.value.length, inputRef.current.value.length);
    }
  }, [isEditing]);

  const handleEditClick = () => {
    setIsEditing(true);
  };

  const handleSaveEdit = () => {
    if (editText.trim()) {
      editTodo(todo.id, editText.trim());
      setIsEditing(false);
    } else {
      deleteTodo(todo.id);
    }
  };

  const handleCancelEdit = () => {
    setEditText(todo.text);
    setIsEditing(false);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      handleSaveEdit();
    } else if (e.key === 'Escape') {
      handleCancelEdit();
    }
  };

  return (
    <li
      className={`todo-item ${todo.completed ? 'completed' : ''}`}
      draggable="true"
      onDragStart={onDragStart}
      onDragEnter={onDragEnter}
      onDragLeave={onDragLeave}
      onDragOver={onDragOver}
      onDrop={onDrop}
      onDragEnd={onDragEnd}
    >
      <input
        type="checkbox"
        checked={todo.completed}
        onChange={() => toggleTodo(todo.id)}
        aria-label={`Mark '${todo.text}' as ${todo.completed ? 'incomplete' : 'complete'}`}
      />

      {isEditing ? (
        <input
          type="text"
          ref={inputRef}
          value={editText}
          onChange={(e) => setEditText(e.target.value)}
          onBlur={handleSaveEdit}
          onKeyDown={handleKeyDown}
          className="todo-item-text-edit"
          aria-label={`Edit todo item: ${todo.text}`}
        />
      ) : (
        <p className="todo-item-text" onDoubleClick={handleEditClick}>
          {todo.text}
        </p>
      )}

      <div className="todo-item-actions">
        {isEditing ? (
          <>
            <button onClick={handleSaveEdit} className="save-btn" aria-label="Save edit">
              ✔
            </button>
            <button onClick={handleCancelEdit} className="cancel-btn" aria-label="Cancel edit">
              ✖
            </button>
          </>
        ) : (
          <>
            <button onClick={handleEditClick} className="edit-btn" aria-label="Edit todo">
              ✏️
            </button>
            <button onClick={() => deleteTodo(todo.id)} className="delete-btn" aria-label="Delete todo">
              🗑️
            </button>
          </>
        )}
      </div>
    </li>
  );
}

export default TodoItem;
