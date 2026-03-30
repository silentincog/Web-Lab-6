import { useState } from 'react';
import { createTask, updateTask } from './api';

export default function TaskForm({ onSaved, editTask, onCancel }) {
  const [title, setTitle] = useState(editTask ? editTask.title : '');
  const [description, setDescription] = useState(editTask ? editTask.description : '');

  async function handleSubmit(e) {
    e.preventDefault();
    if (!title.trim()) return;

    if (editTask) {
      await updateTask(editTask.id, { title, description, done: editTask.done });
    } else {
      await createTask({ title, description, done: false });
    }
    onSaved();
  }

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: '1rem' }}>
      <div>
        <input
          type="text"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
          style={{ marginRight: '8px', padding: '4px', width: '200px' }}
        />
        <input
          type="text"
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          style={{ marginRight: '8px', padding: '4px', width: '300px' }}
        />
        <button type="submit">{editTask ? 'Update' : 'Add'}</button>
        {editTask && (
          <button type="button" onClick={onCancel} style={{ marginLeft: '4px' }}>
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}
