import type { Task } from "@/types/task";

export const dummyTasks: Task[] = [
  {
    id: "task-1",
    title: "Draft project proposal",
    details: "Outline scope, timeline, and budget for the new client project.",
    completed: false,
    completeBy: "2026-07-10",
  },
  {
    id: "task-2",
    title: "Review design mockups",
    details: "Give feedback on the latest homepage and dashboard mockups.",
    completed: true,
    completeBy: "2026-06-28",
  },
  {
    id: "task-3",
    title: "Prepare quarterly report",
    details: "Compile metrics and summarize progress for the team meeting.",
    completed: false,
    completeBy: "2026-07-18",
  },
];
