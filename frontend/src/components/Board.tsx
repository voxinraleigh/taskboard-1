"use client";

import {
  DndContext,
  KeyboardSensor,
  PointerSensor,
  closestCenter,
  useSensor,
  useSensors,
  type DragEndEvent,
} from "@dnd-kit/core";
import {
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { useTasks } from "@/hooks/useTasks";
import { SortableTaskCard } from "./SortableTaskCard";
import { AddTaskForm } from "./AddTaskForm";
import { SortControls } from "./SortControls";

export function Board() {
  const { tasks, addTask, deleteTask, toggleTask, editTask, reorderTasks, sortTasks } =
    useTasks();

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 4 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  );

  function handleDragEnd(event: DragEndEvent) {
    const { active, over } = event;
    if (over && active.id !== over.id) {
      reorderTasks(String(active.id), String(over.id));
    }
  }

  return (
    <div className="mx-auto flex w-full max-w-2xl flex-1 flex-col px-6 py-12">
      <header className="mb-8 border-l-4 border-accent-yellow pl-4">
        <h1 className="text-2xl font-bold text-dark-navy">Task Board</h1>
        <p className="mt-1 text-sm text-gray-text">
          Track, reorder, and complete your tasks.
        </p>
      </header>

      {tasks.length === 0 ? (
        <p className="mb-4 rounded-xl border border-dashed border-black/10 py-10 text-center text-sm text-gray-text">
          No tasks yet. Add your first card below.
        </p>
      ) : (
        <>
          <SortControls onSort={sortTasks} />
          <DndContext
            id="task-board"
            sensors={sensors}
            collisionDetection={closestCenter}
            onDragEnd={handleDragEnd}
          >
            <SortableContext
              items={tasks.map((task) => task.id)}
              strategy={verticalListSortingStrategy}
            >
              <ul className="mb-4 flex flex-col gap-3">
                {tasks.map((task) => (
                  <li key={task.id}>
                    <SortableTaskCard
                      task={task}
                      onToggle={toggleTask}
                      onDelete={deleteTask}
                      onEdit={editTask}
                    />
                  </li>
                ))}
              </ul>
            </SortableContext>
          </DndContext>
        </>
      )}

      <AddTaskForm onAdd={addTask} />
    </div>
  );
}
