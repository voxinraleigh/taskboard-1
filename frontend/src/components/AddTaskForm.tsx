"use client";

import { useState } from "react";
import type { TaskInput } from "@/hooks/useTasks";
import { TaskForm } from "./TaskForm";

interface AddTaskFormProps {
  onAdd: (input: TaskInput) => void;
}

export function AddTaskForm({ onAdd }: AddTaskFormProps) {
  const [isOpen, setIsOpen] = useState(false);

  function handleSubmit(input: TaskInput) {
    onAdd(input);
    setIsOpen(false);
  }

  if (!isOpen) {
    return (
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        className="w-full rounded-xl border-2 border-dashed border-blue-primary/30 py-3 text-sm font-medium text-blue-primary transition-colors hover:border-blue-primary hover:bg-blue-primary/5"
      >
        + Add a card
      </button>
    );
  }

  return (
    <TaskForm
      submitLabel="Add card"
      onSubmit={handleSubmit}
      onCancel={() => setIsOpen(false)}
    />
  );
}
