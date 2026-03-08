import { useState } from "react";
import AddTask from "./childComponents/AddTask";
import TaskList from "./childComponents/TaskList";

const initialTasks = [
  { id: 0, text: "đi lên trên trời ", done: true },
  { id: 1, text: "làm video tiktok", done: false },
  { id: 2, text: "đi bộ 1000km", done: false },
  { id: 3, text: "nói chiện với ma", done: false },
  { id: 4, text: "đi chơi dới gái", done: false },
];

export default function Tasks() {
  const [tasks, setTasks] = useState(initialTasks);

  return (
    <div>
      <h1>Lịch trình du lịch Sapa</h1>

      <AddTask setTasks={setTasks} />

      <TaskList tasks={tasks} setTasks={setTasks} />
    </div>
  );
}