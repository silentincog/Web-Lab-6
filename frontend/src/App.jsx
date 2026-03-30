import { useEffect, useState } from 'react';
import { getTasks } from './api';
import TaskForm from './TaskForm';
import TaskList from './TaskList';

export default function App() {
  const [tasks, setTasks] = useState([]);

  async function loadTasks() {
    const data = await getTasks();
    setTasks(data);
  }

  useEffect(() => {
    loadTasks();
  }, []);

  return (
    <div style={{ padding: '20px', fontFamily: 'monospace' }}>
      <h2>Task Manager</h2>

      <h3>Add Task</h3>
      <TaskForm onSaved={loadTasks} />

      <h3>Tasks</h3>
      <TaskList tasks={tasks} onRefresh={loadTasks} />
    </div>
  );
}
