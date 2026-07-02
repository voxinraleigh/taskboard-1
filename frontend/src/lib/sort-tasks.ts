import type { Task } from "@/types/task";

export type SortField = "title" | "status" | "completeBy";

export function sortTasksBy(tasks: Task[], field: SortField): Task[] {
  const sorted = [...tasks];
  switch (field) {
    case "title":
      sorted.sort((a, b) => a.title.localeCompare(b.title));
      break;
    case "status":
      sorted.sort((a, b) => Number(a.completed) - Number(b.completed));
      break;
    case "completeBy":
      sorted.sort((a, b) => a.completeBy.localeCompare(b.completeBy));
      break;
  }
  return sorted;
}
