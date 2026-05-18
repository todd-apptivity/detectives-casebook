import { useState } from 'react';
import { Link } from 'react-router-dom';

// Features:
// - Add a new todo
// - Mark a todo as complete
// - Delete a todo

interface Todo {
  id: number;
  label: string;
  done: boolean;
}

let nextId = 1;

export default function Case6TodoList() {
  const [input, setInput] = useState('');
  const [todos, setTodos] = useState<Todo[]>([]);

  const handleAdd = () => {
    const text = input.trim();
    if (!text) return;
    setTodos((prev) => [...prev, { id: nextId++, label: text, done: false }]);
    setInput('');
  };

  const handleToggle = (id: number) => {
    setTodos((prev) =>
      prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t))
    );
  };

  const handleDelete = (_id: number) => {
    // intentionally empty
  };

  return (
    <div className="case">
      <Link to="/" className="back-link">← Back to cases</Link>
      <h1>Todo List</h1>
      <p className="lead">Track your daily tasks.</p>
      <div className="row">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="New todo"
        />
        <button type="button" onClick={handleAdd}>Add</button>
      </div>
      <ul className="todo-list">
        {todos.map((t) => (
          <li key={t.id} className={t.done ? 'done' : ''}>
            <input
              type="checkbox"
              checked={t.done}
              onChange={() => handleToggle(t.id)}
            />
            <span className="label">{t.label}</span>
            <button
              type="button"
              className="secondary"
              onClick={() => handleDelete(t.id)}
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
