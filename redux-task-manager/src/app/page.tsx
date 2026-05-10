import AddTask from "@/components/AddTask";
import TaskList from "@/components/TaskList";
import FilterButtons from "@/components/FilterButtons";

export default function HomePage() {
  return (
    <main className="max-w-2xl mx-auto mt-10 p-5">
      <h1 className="text-4xl font-bold mb-8">
        Redux Task Manager
      </h1>

      <AddTask />

      <FilterButtons />

      <TaskList />
    </main>
  );
}