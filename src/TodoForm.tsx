import React, { useState } from 'react';

interface TodoFormProps {
  onSubmit: (title: string) => void | Promise<void>;
  initialTitle: string;
  onCancel?: () => void;
  isSubmitting: boolean; // New prop
}

const TodoForm: React.FC<TodoFormProps> = ({ onSubmit, initialTitle, onCancel, isSubmitting }) => {
  const [title, setTitle] = useState(initialTitle);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) {
      alert('Title is required!');
      return;
    }
    onSubmit(title.trim());
    if (!initialTitle) setTitle('');
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: '30px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
      <input
        type="text"
        placeholder="Enter todo title..."
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        style={{ padding: '10px', fontSize: '16px', borderRadius: '4px', border: '1px solid #ccc' }}
        disabled={isSubmitting}
        autoFocus
      />
      <div style={{ display: 'flex', gap: '10px' }}>
        <button
          type="submit"
          disabled={isSubmitting}
          style={{
            padding: '10px 20px',
            background: '#007bff',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: isSubmitting ? 'not-allowed' : 'pointer',
            opacity: isSubmitting ? 0.7 : 1,
          }}
        >
          {isSubmitting ? 'Saving...' : initialTitle ? 'Update' : 'Add'} Todo
        </button>
        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            disabled={isSubmitting}
            style={{ padding: '10px 20px', background: '#6c757d', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  );
};

export default TodoForm;