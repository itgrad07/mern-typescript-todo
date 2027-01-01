import { useEffect, useState } from "react";
import axios from "axios";

import TodoList from "./components/TodoList";
import type { Todo } from "./types/Todo";
import "./App.css";

// send requests to BACKEND
const API_URL = "http://localhost:5000/api/todos";

const App = () => {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [title, setTitle] = useState("");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchTodos = async () => {
      try {
        // const res = await axios.get()
        // const res = await fetch(API_URL);
        // const data = await res.json();
        const response = await axios.get<Todo[]>(API_URL);
        setTodos(response.data);
        console.log("response.data", response.data);
        setError("");
      } catch {
        setError("Unable to load tasks.");
      } finally {
        setLoading(false);
      }
    };

    void fetchTodos();
  }, []);

  const handleToggle = async (todo: Todo) => {
    try {
      const response = await axios.patch<Todo>(`${API_URL}/${todo._id}`, {
        completed: !todo.completed,
      });

      setTodos((prev) =>
        prev.map((t) => (t._id === todo._id ? response.data : t)),
      );
    } catch {
      setError("Unable to update todo.");
    }
  };

  const handleEdit = (todo: Todo) => {
    setTitle(todo.title);
    setEditingId(todo._id);
  };

  const handleDelete = async (id: string) => {
    try {
      await axios.delete(`${API_URL}/${id}`);

      setTodos((prev: Todo[]) => prev.filter((t) => t._id !== id));
    } catch {
      setError("Unable to delete todo");
    }
  };

  const cancelEdit = () => {
    setTitle("");
    setEditingId(null);
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!title.trim()) return;

    try {
      if (editingId) {
        const response = await axios.patch<Todo>(`${API_URL}/${editingId}`, {
          title,
        });

        setTodos((prev) =>
          prev.map((t) => (t._id === editingId ? response.data : t)),
        );

        setEditingId(null);
      } else {
        const response = await axios.post<Todo>(API_URL, { title });

        setTodos((prev) => [response.data, ...prev]);
      }

      setTitle("");
      setError("");
    } catch {
      setError("Unable to save task.");
    }
  };

  const completedCount = todos.filter((t) => t.completed).length;

  return (
    <main className="container">
      <div className="todo-card">
        <h1>My Todo App</h1>

        <p className="subtitle">Organise your day, one task at a time.</p>

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Enter a task..."
            value={title}
            onChange={(event) => setTitle(event.target.value)}
          />

          <button type="submit">{editingId ? "Update" : "Add Task"}</button>

          {editingId && (
            <button type="button" onClick={cancelEdit}>
              Cancel
            </button>
          )}
        </form>

        {error && <p className="error">{error}</p>}

        <div className="stats">
          <span>Total: {todos.length}</span>
          <span>Completed: {completedCount}</span>
          <span>Pending: {todos.length - completedCount}</span>
        </div>

        {loading ? (
          <p>Loading tasks...</p>
        ) : (
          <TodoList
            todos={todos}
            onToggle={handleToggle}
            onDelete={handleDelete}
            onEdit={handleEdit}
          />
        )}
      </div>
    </main>
  );
};

export default App;
