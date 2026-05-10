"use client";

import { useDispatch } from "react-redux";
import { setFilter } from "@/redux/features/tasks/taskSlice";

export default function FilterButtons() {
  const dispatch = useDispatch();

  return (
    <div className="flex gap-3 mb-6">
      <button
        onClick={() => dispatch(setFilter("all"))}
        className="border px-4 py-2 rounded"
      >
        All
      </button>

      <button
        onClick={() => dispatch(setFilter("completed"))}
        className="border px-4 py-2 rounded"
      >
        Completed
      </button>

      <button
        onClick={() => dispatch(setFilter("pending"))}
        className="border px-4 py-2 rounded"
      >
        Pending
      </button>
    </div>
  );
}