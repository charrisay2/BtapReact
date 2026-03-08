import { useState } from "react";

export default function AddTask({ setTasks }) {
  const [text, setText] = useState("");

  const handleAddTask = () => {
    setTasks(tasks => [
      ...tasks,
      { id: Date.now(), text, done: false }
    ]);
    setText("");
  };

  return (
    <>
      <input
        placeholder="Add task"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <button onClick={handleAddTask}>Add</button>
    </>
  );
}