import React from 'react';
import { Todo } from './types/todo';

interface TodoListProps {
  todos: Todo[];
  onEdit: (todo: Todo) => void;
  onDelete: (id: number) => void;
  onToggleComplete: (todo: Todo) => void;
}

const TodoList: React.FC<TodoListProps> = ({
  todos,
  onEdit,
  onDelete,
  onToggleComplete,
}) => {
  return (
    <ul>
      {todos.map((todo) => (
        <li key={todo.id} style={{ marginBottom: '10px' }}>
          <input
            type="checkbox"
            checked={todo.completed}
            onChange={() => onToggleComplete(todo)}
          />

          <span
            style={{
              marginLeft: '8px',
              textDecoration: todo.completed ? 'line-through' : 'none',
            }}
          >
            {todo.title}
          </span>

          <button onClick={() => onEdit(todo)} style={{ marginLeft: '10px' }}>
            Edit
          </button>

          <button onClick={() => onDelete(todo.id)} style={{ marginLeft: '5px' }}>
            Delete
          </button>
        </li>
      ))}
    </ul>
  );
};

export default TodoList;
