import { describe, expect, it } from "vitest";
import { act, renderHook } from "@testing-library/react";
import { useTasks } from "./useTasks";
import { dummyTasks } from "@/lib/dummy-tasks";

describe("useTasks", () => {
  it("seeds state with the 3 dummy tasks, sorted by complete-by date", () => {
    const { result } = renderHook(() => useTasks());
    expect(result.current.tasks).toHaveLength(3);
    expect(result.current.tasks.map((t) => t.id)).toEqual(
      [...dummyTasks]
        .sort((a, b) => a.completeBy.localeCompare(b.completeBy))
        .map((t) => t.id)
    );
  });

  it("adds a new task to the end of the list", () => {
    const { result } = renderHook(() => useTasks());

    act(() => {
      result.current.addTask({
        title: "New task",
        details: "Some details",
        completeBy: "2026-08-01",
      });
    });

    expect(result.current.tasks).toHaveLength(4);
    const added = result.current.tasks[3];
    expect(added.title).toBe("New task");
    expect(added.details).toBe("Some details");
    expect(added.completeBy).toBe("2026-08-01");
    expect(added.completed).toBe(false);
    expect(added.id).toBeTruthy();
  });

  it("deletes a task by id", () => {
    const { result } = renderHook(() => useTasks());
    const idToDelete = result.current.tasks[1].id;

    act(() => {
      result.current.deleteTask(idToDelete);
    });

    expect(result.current.tasks).toHaveLength(2);
    expect(result.current.tasks.find((t) => t.id === idToDelete)).toBeUndefined();
  });

  it("toggles a task's completed state", () => {
    const { result } = renderHook(() => useTasks());
    const target = result.current.tasks[0];
    const initial = target.completed;

    act(() => {
      result.current.toggleTask(target.id);
    });

    expect(result.current.tasks[0].completed).toBe(!initial);

    act(() => {
      result.current.toggleTask(target.id);
    });

    expect(result.current.tasks[0].completed).toBe(initial);
  });

  it("reorders tasks by moving the active task to the over task's position", () => {
    const { result } = renderHook(() => useTasks());
    const [first, second, third] = result.current.tasks;

    act(() => {
      result.current.reorderTasks(first.id, third.id);
    });

    expect(result.current.tasks.map((t) => t.id)).toEqual([
      second.id,
      third.id,
      first.id,
    ]);
  });

  it("is a no-op when reordering with an unknown id", () => {
    const { result } = renderHook(() => useTasks());
    const before = result.current.tasks.map((t) => t.id);

    act(() => {
      result.current.reorderTasks("missing-id", before[0]);
    });

    expect(result.current.tasks.map((t) => t.id)).toEqual(before);
  });

  it("edits a task's title, details, and complete-by date without changing its id or completed state", () => {
    const { result } = renderHook(() => useTasks());
    const target = result.current.tasks[0];

    act(() => {
      result.current.editTask(target.id, {
        title: "Updated title",
        details: "Updated details",
        completeBy: "2026-12-25",
      });
    });

    const edited = result.current.tasks.find((t) => t.id === target.id);
    expect(edited).toMatchObject({
      id: target.id,
      title: "Updated title",
      details: "Updated details",
      completeBy: "2026-12-25",
      completed: target.completed,
    });
    expect(result.current.tasks).toHaveLength(3);
  });

  it("is a no-op when editing an unknown id", () => {
    const { result } = renderHook(() => useTasks());
    const before = result.current.tasks;

    act(() => {
      result.current.editTask("missing-id", {
        title: "Should not apply",
        details: "",
        completeBy: "2026-01-01",
      });
    });

    expect(result.current.tasks).toEqual(before);
  });

  it("sorts tasks by title alphabetically", () => {
    const { result } = renderHook(() => useTasks());

    act(() => {
      result.current.sortTasks("title");
    });

    expect(result.current.tasks.map((t) => t.title)).toEqual(
      [...dummyTasks.map((t) => t.title)].sort((a, b) => a.localeCompare(b))
    );
  });

  it("sorts tasks by completion status, incomplete first", () => {
    const { result } = renderHook(() => useTasks());

    act(() => {
      result.current.sortTasks("status");
    });

    const completedFlags = result.current.tasks.map((t) => t.completed);
    expect(completedFlags).toEqual([...completedFlags].sort());
  });

  it("re-sorting is a one-time reorder, not a locked mode", () => {
    const { result } = renderHook(() => useTasks());

    act(() => {
      result.current.sortTasks("title");
    });
    const afterSort = result.current.tasks.map((t) => t.id);
    const [first, , third] = result.current.tasks;

    act(() => {
      result.current.reorderTasks(first.id, third.id);
    });

    expect(result.current.tasks.map((t) => t.id)).not.toEqual(afterSort);
  });
});
