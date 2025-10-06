import { create } from 'zustand';
import { persist } from 'zustand/middleware';

const useTodoStore = create(
  persist(
    (set) => ({
      todos: [
        { id: '1', text: 'Plan weekly content calendar 🗓️', completed: false },
        { id: '2', text: 'Review pull requests for new features ✨', completed: true },
        { id: '3', text: 'Grocery shopping (milk, eggs, bread) 🛒', completed: false },
        { id: '4', text: 'Call mom to wish happy birthday 🎂', completed: false },
        { id: '5', text: 'Read chapter 3 of "The Pragmatic Programmer" 📖', completed: false }
      ],

      addTodo: (text) => {
        set((state) => ({
          todos: [...state.todos, { id: Date.now().toString(), text, completed: false }],
        }));
      },

      toggleTodo: (id) => {
        set((state) => ({
          todos: state.todos.map((todo) =>
            todo.id === id ? { ...todo, completed: !todo.completed } : todo
          ),
        }));
      },

      deleteTodo: (id) => {
        set((state) => ({
          todos: state.todos.filter((todo) => todo.id !== id),
        }));
      },

      editTodo: (id, newText) => {
        set((state) => ({
          todos: state.todos.map((todo) =>
            todo.id === id ? { ...todo, text: newText } : todo
          ),
        }));
      },

      reorderTodos: (draggedId, targetId) => {
        set((state) => {
          const todos = [...state.todos];
          const draggedIndex = todos.findIndex(todo => todo.id === draggedId);
          const targetIndex = todos.findIndex(todo => todo.id === targetId);

          if (draggedIndex === -1 || targetIndex === -1 || draggedIndex === targetIndex) return { todos };

          const [draggedItem] = todos.splice(draggedIndex, 1);
          todos.splice(targetIndex, 0, draggedItem);

          return { todos };
        });
      },
    }),
    {
      name: 'todo-storage', // unique name for local storage key
    }
  )
);

export default useTodoStore;
