import React from 'react';
import TodoForm from './TodoForm.jsx';
import TodoList from './TodoList.jsx';

function App() {
  return (
    <div className="app-container">
      <header className="app-header">
        <h1>⚡️ Supercharged Todo List ⚡️</h1>
        <p>Drag, drop, and conquer your tasks!</p>
      </header>
      <main className="app-main">
        <TodoForm />
        <TodoList />
      </main>
    </div>
  );
}

export default App;
