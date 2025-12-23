import React, { useEffect, useState } from 'react';
import axios from 'axios';
import TodoList from './TodoList';
import TodoForm from './TodoForm';
import { Todo } from './types/todo';



const API_BASE_URL = 'http://localhost:3000';

const App: React.FC = () => {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [editingTodo, setEditingTodo] = useState<Todo | null>(null);
  const [loading, setLoading] = useState(true);

  const fetchTodos = async () => {
    try {
      const res = await axios.get<Todo[]>(`${API_BASE_URL}/todos`);
      setTodos(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTodos();
  }, []);

  const createTodo = async (title: string) => {
    const res = await axios.post<Todo>(`${API_BASE_URL}/todos`, { title });
    setTodos((prev) => [res.data, ...prev]);
  };

  const updateTodo = async (todo: Todo) => {
    const res = await axios.put<Todo>(
      `${API_BASE_URL}/todos/${todo.id}`,
      {
        title: todo.title,
        completed: todo.completed,
      }
    );

    setTodos((prev) =>
      prev.map((t) => (t.id === todo.id ? res.data : t))
    );
    setEditingTodo(null);
  };

  const deleteTodo = async (id: number) => {
    await axios.delete(`${API_BASE_URL}/todos/${id}`);
    setTodos((prev) => prev.filter((t) => t.id !== id));
  };

  return (
    <div style={{ maxWidth: 600, margin: '40px auto' }}>
      <h1>Todo App</h1>

      <TodoForm
        initialTitle={editingTodo?.title || ''}
        isSubmitting={false}
        onSubmit={(title) =>
          editingTodo
            ? updateTodo({ ...editingTodo, title })
            : createTodo(title)
        }
        onCancel={editingTodo ? () => setEditingTodo(null) : undefined}
      />

      {loading ? (
        <p>Loading...</p>
      ) : (
        <TodoList
          todos={todos}
          onEdit={setEditingTodo}
          onDelete={deleteTodo}
          onToggleComplete={(todo) =>
            updateTodo({ ...todo, completed: !todo.completed })
          }
        />
      )}
    </div>
  );
};

export default App;
