import { useState } from 'react';

function TaskForm({ onAddTask }) {
  const [taskText, setTaskText] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();

    const trimmedText = taskText.trim();

    // Do not add empty tasks.
    if (!trimmedText) {
      return;
    }

    onAddTask(trimmedText);
    setTaskText('');
  };

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <label htmlFor="task-input">New task</label>
      <div className="form-row">
        <input
          id="task-input"
          type="text"
          value={taskText}
          onChange={(event) => setTaskText(event.target.value)}
          placeholder="Write a task..."
        />
        <button type="submit">Add Task</button>
      </div>
    </form>
  );
}

export default TaskForm;
