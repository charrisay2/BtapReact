import { useState } from "react";

export default function TaskList({ tasks, setTasks }) {
  return (
    <ul>
      {tasks.map(task => (
        <li key={task.id}>
          <Task task={task} setTasks={setTasks} />
        </li>
      ))}
    </ul>
  );
}

function Task({ task, setTasks }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(task.text);

  const updateTask = (changes) =>
    setTasks(tasks =>
      tasks.map(t => (t.id === task.id ? { ...t, ...changes } : t))
    );

  return (
    <>
      <input
        type="checkbox"
        checked={task.done}
        onChange={e => updateTask({ done: e.target.checked })}
      />

      {isEditing ? (
        <input value={editText} onChange={e => setEditText(e.target.value)} />
      ) : (
        <span>{task.text}</span>
      )}

      {isEditing ? (
        <button
          onClick={() => {
            updateTask({ text: editText });
            setIsEditing(false);
          }}
        >
          Save
        </button>
      ) : (
        <button onClick={() => setIsEditing(true)}>Edit</button>
      )}

      <button onClick={() => setTasks(tasks => tasks.filter(t => t.id !== task.id))}>
        Delete
      </button>
    </>
  );
}