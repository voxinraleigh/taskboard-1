"use client";

import { useState } from "react";
import type { TaskInput } from "@/hooks/useTasks";

interface TaskFormProps {
  initialValues?: TaskInput;
  submitLabel: string;
  onSubmit: (input: TaskInput) => void;
  onCancel: () => void;
}

const emptyValues: TaskInput = { title: "", details: "", completeBy: "" };

export function TaskForm({
  initialValues = emptyValues,
  submitLabel,
  onSubmit,
  onCancel,
}: TaskFormProps) {
  const [values, setValues] = useState<TaskInput>(initialValues);

  function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    if (!values.title.trim() || !values.completeBy) return;
    onSubmit(values);
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col gap-3 rounded-xl border border-black/5 bg-white p-4 shadow-sm"
    >
      <input
        autoFocus
        type="text"
        placeholder="Title"
        value={values.title}
        onChange={(e) => setValues({ ...values, title: e.target.value })}
        required
        className="rounded-lg border border-black/10 px-3 py-2 text-sm text-dark-navy outline-none focus:border-blue-primary"
      />
      <textarea
        placeholder="Details"
        value={values.details}
        onChange={(e) => setValues({ ...values, details: e.target.value })}
        rows={2}
        className="resize-none rounded-lg border border-black/10 px-3 py-2 text-sm text-dark-navy outline-none focus:border-blue-primary"
      />
      <label className="flex items-center gap-2 text-sm text-gray-text">
        Complete by
        <input
          type="date"
          value={values.completeBy}
          onChange={(e) => setValues({ ...values, completeBy: e.target.value })}
          required
          className="rounded-lg border border-black/10 px-2 py-1 text-sm text-dark-navy outline-none focus:border-blue-primary"
        />
      </label>
      <div className="flex gap-2">
        <button
          type="submit"
          className="rounded-lg bg-purple-secondary px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-purple-secondary/90"
        >
          {submitLabel}
        </button>
        <button
          type="button"
          onClick={onCancel}
          className="rounded-lg px-4 py-2 text-sm font-medium text-gray-text hover:text-dark-navy"
        >
          Cancel
        </button>
      </div>
    </form>
  );
}
