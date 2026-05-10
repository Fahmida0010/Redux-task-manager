"use client";

import { useDispatch } from "react-redux";
import {
  deleteTask,
  toggleTask,
} from "@/redux/features/tasks/taskSlice";

export default function TaskItem({ task }) {
  const dispatch = useDispatch();

  return (
    <div className="flex justify-between items-center border p-3 rounded mb-3">
      <h2
        className={`cursor-pointer ${
          task.completed ? "line-through text-gray-400" : ""
        }`}
        onClick={() => dispatch(toggleTask(task.id))}
      >
        {task.text}
      </h2>

      <button
        onClick={() => dispatch(deleteTask(task.id))}
        className="bg-red-500 text-white px-3 py-1 rounded"
      >
        Delete
      </button>
    </div>
  );
}