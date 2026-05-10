"use client";

import { useState } from "react";
import { useDispatch } from "react-redux";
import { addTask } from "@/redux/features/tasks/taskSlice";

export default function AddTask() {
  const [text, setText] = useState("");
  const dispatch = useDispatch();

  const handleAddTask = () => {
    if (!text.trim()) return;

    dispatch(addTask(text));
    setText("");
  };

  return (
    <div className="flex gap-3 mb-6">
      <input
        type="text"
        placeholder="Enter task..."
        value={text}
        onChange={(e) => setText(e.target.value)}
        className="border p-2 rounded w-full"
      />

      <button
        onClick={handleAddTask}
        className="bg-black text-white px-4 rounded"
      >
        Add
      </button>
    </div>
  );
}