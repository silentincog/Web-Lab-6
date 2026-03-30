import { useState } from 'react';
import { deleteTask, updateTask } from './api';
import TaskForm from './TaskForm';

export default function TaskList({ tasks, onRefresh }) {
  const [editingId, setEditingId] = useState(null);

  async function handleDelete(id) {
    await deleteTask(id);
    onRefresh();
  }

  async function handleToggleDone(task) {
    await updateTask(task.id, { title: task.title, description: task.description, done: !task.done });
    onRefresh();
  }

  if (tasks.length === 0) {
    return <p>No tasks yet.</p>;
  }

  return (
    <table border="1" cellPadding="8" style={{ borderCollapse: 'collapse', width: '100%' }}>
      <thead>
        <tr>
          <th>ID</th>
          <th>Title</th>
          <th>Description</th>
          <th>Done</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        {tasks.map((task) =>
          editingId === task.id ? (
            <tr key={task.id}>
              <td colSpan="5">
                <TaskForm
                  editTask={task}
                  onSaved={() => { setEditingId(null); onRefresh(); }}
                  onCancel={() => setEditingId(null)}
                />
              </td>
            </tr>
          ) : (
            <tr key={task.id}>
              <td>{task.id}</td>
              <td style={{ textDecoration: task.done ? 'line-through' : 'none' }}>{task.title}</td>
              <td>{task.description}</td>
              <td>
                <input
                  type="checkbox"
                  checked={task.done}
                  onChange={() => handleToggleDone(task)}
                />
              </td>
              <td>
                <button onClick={() => setEditingId(task.id)}>Edit</button>
                {' '}
                <button onClick={() => handleDelete(task.id)}>Delete</button>
              </td>
            </tr>
          )
        )}
      </tbody>
    </table>
  );
}
