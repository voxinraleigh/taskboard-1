import { describe, expect, it } from "vitest";
import { sortTasksBy } from "./sort-tasks";
import type { Task } from "@/types/task";

const tasks: Task[] = [
  { id: "1", title: "Bravo", details: "", completed: true, completeBy: "2026-07-15" },
  { id: "2", title: "Alpha", details: "", completed: false, completeBy: "2026-07-01" },
  { id: "3", title: "Charlie", details: "", completed: false, completeBy: "2026-07-30" },
];

describe("sortTasksBy", () => {
  it("sorts by title alphabetically", () => {
    const result = sortTasksBy(tasks, "title");
    expect(result.map((t) => t.title)).toEqual(["Alpha", "Bravo", "Charlie"]);
  });

  it("sorts by status, incomplete first", () => {
    const result = sortTasksBy(tasks, "status");
    expect(result.map((t) => t.completed)).toEqual([false, false, true]);
  });

  it("sorts by complete-by date, soonest first", () => {
    const result = sortTasksBy(tasks, "completeBy");
    expect(result.map((t) => t.id)).toEqual(["2", "1", "3"]);
  });

  it("does not mutate the original array", () => {
    const original = [...tasks];
    sortTasksBy(tasks, "title");
    expect(tasks).toEqual(original);
  });
});
