"use client";

import { useState } from "react";
import type { Task } from "@/types/task";
import { dummyTasks } from "@/lib/dummy-tasks";
import { sortTasksBy, type SortField } from "@/lib/sort-tasks";

export interface TaskInput {
  title: string;
  details: string;
  completeBy: string;
}

export function useTasks() {
  const [tasks, setTasks] = useState<Task[]>(() =>
    sortTasksBy(dummyTasks, "completeBy")
  );

  function addTask(input: TaskInput) {
    const task: Task = {
      id: crypto.randomUUID(),
      title: input.title,
      details: input.details,
      completeBy: input.completeBy,
      completed: false,
    };
    setTasks((current) => [...current, task]);
  }

  function deleteTask(id: string) {
    setTasks((current) => current.filter((task) => task.id !== id));
  }

  function toggleTask(id: string) {
    setTasks((current) =>
      current.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  }

  function editTask(id: string, input: TaskInput) {
    setTasks((current) =>
      current.map((task) => (task.id === id ? { ...task, ...input } : task))
    );
  }

  function reorderTasks(activeId: string, overId: string) {
    setTasks((current) => {
      const activeIndex = current.findIndex((task) => task.id === activeId);
      const overIndex = current.findIndex((task) => task.id === overId);
      if (activeIndex === -1 || overIndex === -1) return current;

      const next = [...current];
      const [moved] = next.splice(activeIndex, 1);
      next.splice(overIndex, 0, moved);
      return next;
    });
  }

  function sortTasks(field: SortField) {
    setTasks((current) => sortTasksBy(current, field));
  }

  return { tasks, addTask, deleteTask, toggleTask, editTask, reorderTasks, sortTasks };
}
