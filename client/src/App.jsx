import { useEffect, useState } from 'react';

const tasksUrl = 'http://localhost:5000/api/tasks';

export default function App() {
  const [taskText, setTaskText] = useState('');
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    fetch(tasksUrl)
      .then((response) => {
        if (!response.ok) throw new Error('Could not load tasks');
        return response.json();
      })
      .then(setTasks)
      .catch((error) => console.error(error));
  }, []);

  async function addTask(event) {
    event.preventDefault();

    const title = taskText.trim();
    if (!title) return;

    try {
      const response = await fetch(tasksUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title }),
      });

      if (!response.ok) throw new Error('Could not add task');

      const savedTask = await response.json();
      setTasks((currentTasks) => [...currentTasks, savedTask]);
      setTaskText('');
    } catch (error) {
      alert(error.message);
    }
  }

 async function toggleTask(id) {
  const task = tasks.find((item) => item.id === id);
  if (!task) return;

  try {
    const response = await fetch(`${tasksUrl}/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ completed: !task.completed }),
    });

    if (!response.ok) throw new Error('Could not update task');

    const updatedTask = await response.json();
    setTasks((currentTasks) =>
      currentTasks.map((item) => (item.id === id ? updatedTask : item))
    );
  } catch (error) {
    alert(error.message);
  }
}

  async function deleteTask(id) {
  try {
    const response = await fetch(`${tasksUrl}/${id}`, {
      method: 'DELETE',
    });

    if (!response.ok) throw new Error('Could not delete task');

    setTasks((currentTasks) =>
      currentTasks.filter((task) => task.id !== id)
    );
  } catch (error) {
    alert(error.message);
  }
}

  return (
    <main>
      <h1>My To-Do List</h1>

      <form onSubmit={addTask}>
        <label htmlFor="task">New task</label>
        <input
          id="task"
          value={taskText}
          onChange={(event) => setTaskText(event.target.value)}
        />
        <button type="submit">Add Task</button>
      </form>

      <ul>
        {tasks.map((task) => (
          <li key={task.id}>
            <label>
              <input
                type="checkbox"
                checked={task.completed}
                onChange={() => toggleTask(task.id)}
              />
              <span style={{ textDecoration: task.completed ? 'line-through' : 'none' }}>
                {task.title}
              </span>
            </label>
            <button type="button" onClick={() => deleteTask(task.id)}>
              Delete
            </button>
          </li>
        ))}
      </ul>
    </main>
  );
}