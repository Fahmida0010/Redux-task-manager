"use client";

import { useSelector } from "react-redux";
import TaskItem from "./TaskItem";

export default function TaskList() {
  const { tasks, filter } = useSelector(
    (state) => state.tasks
  );

  let filteredTasks = tasks;

  if (filter === "completed") {
    filteredTasks = tasks.filter((task) => task.completed);
  }

  if (filter === "pending") {
    filteredTasks = tasks.filter((task) => !task.completed);
  }

  return (
    <div>
      {filteredTasks.map((task) => (
        <TaskItem key={task.id} task={task} />
      ))}
    </div>
  );
}