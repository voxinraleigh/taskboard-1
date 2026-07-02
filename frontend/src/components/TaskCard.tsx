"use client";

import { useState } from "react";
import type { Task } from "@/types/task";
import type { TaskInput } from "@/hooks/useTasks";
import { TaskForm } from "./TaskForm";

interface TaskCardProps {
  task: Task;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onEdit: (id: string, input: TaskInput) => void;
  dragHandleProps?: React.HTMLAttributes<HTMLButtonElement>;
  isDragging?: boolean;
}

function formatCompleteBy(dateString: string) {
  const [year, month, day] = dateString.split("-").map(Number);
  const date = new Date(year, month - 1, day);
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export function TaskCard({
  task,
  onToggle,
  onDelete,
  onEdit,
  dragHandleProps,
  isDragging,
}: TaskCardProps) {
  const [isEditing, setIsEditing] = useState(false);

  if (isEditing) {
    return (
      <TaskForm
        initialValues={{
          title: task.title,
          details: task.details,
          completeBy: task.completeBy,
        }}
        submitLabel="Save"
        onSubmit={(input) => {
          onEdit(task.id, input);
          setIsEditing(false);
        }}
        onCancel={() => setIsEditing(false)}
      />
    );
  }

  return (
    <div
      data-testid="task-card"
      className={`group flex items-start gap-3 rounded-xl border border-black/5 bg-white p-4 shadow-sm transition-shadow ${
        isDragging ? "shadow-lg ring-2 ring-accent-yellow" : "hover:shadow-md"
      }`}
    >
      <button
        type="button"
        aria-label={task.completed ? "Mark task as not complete" : "Mark task as complete"}
        onClick={() => onToggle(task.id)}
        className={`mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 transition-colors ${
          task.completed
            ? "border-purple-secondary bg-purple-secondary"
            : "border-gray-text/40 bg-white"
        }`}
      >
        {task.completed && (
          <svg viewBox="0 0 12 12" className="h-3 w-3 fill-none stroke-white stroke-2">
            <path d="M2 6l2.5 2.5L10 3" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        )}
      </button>

      <div className="min-w-0 flex-1">
        <h3
          className={`text-base font-semibold text-dark-navy ${
            task.completed ? "line-through opacity-50" : ""
          }`}
        >
          {task.title}
        </h3>
        {task.details && (
          <p
            className={`mt-1 text-sm text-gray-text ${
              task.completed ? "line-through opacity-50" : ""
            }`}
          >
            {task.details}
          </p>
        )}
        <div className="mt-2 inline-flex items-center gap-1 rounded-full bg-blue-primary/10 px-2 py-0.5 text-xs font-medium text-blue-primary">
          Complete by {formatCompleteBy(task.completeBy)}
        </div>
      </div>

      <button
        type="button"
        aria-label="Edit task"
        onClick={() => setIsEditing(true)}
        className="shrink-0 rounded-full p-1 text-gray-text opacity-0 transition-opacity hover:text-blue-primary group-hover:opacity-100 focus-visible:opacity-100"
      >
        <svg viewBox="0 0 20 20" className="h-4 w-4 fill-current">
          <path d="M13.5 3.5l3 3L6 17H3v-3L13.5 3.5z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" fill="none" />
        </svg>
      </button>

      <button
        type="button"
        aria-label="Delete task"
        onClick={() => onDelete(task.id)}
        className="shrink-0 rounded-full p-1 text-gray-text opacity-0 transition-opacity hover:text-purple-secondary group-hover:opacity-100 focus-visible:opacity-100"
      >
        <svg viewBox="0 0 20 20" className="h-4 w-4 fill-current">
          <path d="M6 6l8 8M14 6l-8 8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" fill="none" />
        </svg>
      </button>

      <button
        type="button"
        aria-label="Drag to reorder task"
        className="mt-1 shrink-0 cursor-grab touch-none rounded p-1 text-gray-text/60 hover:text-dark-navy active:cursor-grabbing"
        {...dragHandleProps}
      >
        <svg viewBox="0 0 20 20" className="h-4 w-4 fill-current">
          <circle cx="7" cy="5" r="1.3" />
          <circle cx="13" cy="5" r="1.3" />
          <circle cx="7" cy="10" r="1.3" />
          <circle cx="13" cy="10" r="1.3" />
          <circle cx="7" cy="15" r="1.3" />
          <circle cx="13" cy="15" r="1.3" />
        </svg>
      </button>
    </div>
  );
}
