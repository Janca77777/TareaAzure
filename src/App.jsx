import { useState } from 'react';
import TaskForm from './components/TaskForm.jsx';
import TaskList from './components/TaskList.jsx';

function App() {
  // tasks stores all task objects. Each task has an id, text, and completed value.
  const [tasks, setTasks] = useState([]);

  const addTask = (taskText) => {
    const newTask = {
      id: Date.now(),
      text: taskText,
      completed: false,
    };

    setTasks([...tasks, newTask]);
  };

  const toggleTask = (taskId) => {
    setTasks(
      tasks.map((task) =>
        task.id === taskId ? { ...task, completed: !task.completed } : task,
      ),
    );
  };

  const deleteTask = (taskId) => {
    setTasks(tasks.filter((task) => task.id !== taskId));
  };

  const completedTasks = tasks.filter((task) => task.completed).length;

  return (
    <main className="app">
      <section className="task-manager" aria-labelledby="app-title">
        <header className="app-header">
          <p className="eyebrow">React + Vite</p>
          <h1 id="app-title">Task Manager</h1>
          <p className="subtitle">A simple app to add, complete, and delete tasks.</p>
        </header>

        <TaskForm onAddTask={addTask} />

        <section className="stats" aria-label="Task summary">
          <p>
            Total tasks: <strong>{tasks.length}</strong>
          </p>
          <p>
            Completed: <strong>{completedTasks}</strong>
          </p>
        </section>

        <TaskList tasks={tasks} onToggleTask={toggleTask} onDeleteTask={deleteTask} />
      </section>
    </main>
  );
}

export default App;
